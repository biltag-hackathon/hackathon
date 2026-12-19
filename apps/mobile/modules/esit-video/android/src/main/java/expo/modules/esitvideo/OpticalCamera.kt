package expo.modules.esitvideo

import android.content.Context
import android.util.Base64
import android.graphics.Rect
import android.media.Image
import android.util.Size
import android.view.ViewGroup
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.core.resolutionselector.ResolutionSelector
import androidx.camera.core.resolutionselector.ResolutionStrategy
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.lifecycle.LifecycleOwner
import com.google.mlkit.vision.barcode.BarcodeScanning
import com.google.mlkit.vision.barcode.BarcodeScannerOptions
import com.google.mlkit.vision.barcode.common.Barcode
import com.google.mlkit.vision.common.InputImage
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView

/** CameraX drops stale frames and passes all QR codes in one event. ML Kit is packaged locally. */
class OpticalCamera(context: Context, app: AppContext) : ExpoView(context, app) {
  override val shouldUseAndroidLayout = true
  private val onCodes by EventDispatcher()
  private val onFailure by EventDispatcher()
  private val executor = ContextCompat.getMainExecutor(context)
  private val previewView = PreviewView(context).apply {
    implementationMode = PreviewView.ImplementationMode.COMPATIBLE
    scaleType = PreviewView.ScaleType.FIT_CENTER
  }
  private var release: (() -> Unit)? = null
  private var version = 0
  private var crop: Rect? = null
  private var tick = 0
  private var luminance = ByteArray(0)

  // QR only needs luminance. Reuse one neutral NV21 buffer until ML Kit finishes.
  private fun region(image: Image, rect: Rect): InputImage {
    val width = rect.width()
    val height = rect.height()
    val y = image.planes[0]
    val bytes = y.buffer.duplicate()
    if (luminance.size != width * height * 3 / 2) {
      luminance = ByteArray(width * height * 3 / 2) { 128.toByte() }
    }
    for (row in 0 until height) {
      bytes.position((rect.top + row) * y.rowStride + rect.left)
      bytes.get(luminance, row * width, width)
    }
    return InputImage.fromByteArray(luminance,width,height,0,InputImage.IMAGE_FORMAT_NV21)
  }

  init { addView(previewView, ViewGroup.LayoutParams(-1,-1)) }

  @androidx.camera.core.ExperimentalGetImage
  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    val session = ++version
    val future = ProcessCameraProvider.getInstance(context)
    future.addListener({
      if (session != version) return@addListener
      try {
        val owner = appContext.currentActivity as LifecycleOwner
        val provider = future.get()
        val preview = Preview.Builder().build()
        preview.setSurfaceProvider(previewView.surfaceProvider)
        val resolution = ResolutionSelector.Builder()
          .setResolutionStrategy(ResolutionStrategy(Size(1920,1080),ResolutionStrategy.FALLBACK_RULE_CLOSEST_LOWER_THEN_HIGHER)).build()
        val analysis = ImageAnalysis.Builder()
          .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
          .setResolutionSelector(resolution).build()
        val scanner = BarcodeScanning.getClient(BarcodeScannerOptions.Builder().setBarcodeFormats(Barcode.FORMAT_QR_CODE).build())
        release = {
          analysis.clearAnalyzer()
          provider.unbind(analysis,preview)
          scanner.close()
        }
        analysis.setAnalyzer(executor) { frame ->
          val image = frame.image
          if (image == null || session != version) {
            frame.close()
          } else {
            try {
              val roi = if (++tick % 12 == 0) null else crop?.takeIf {
                it.right <= image.width && it.bottom <= image.height && image.planes[0].pixelStride == 1
              }
              // Use the sensor coordinate system for both QR detection and cropping.
              scanner.process(if (roi != null) region(image,roi) else InputImage.fromMediaImage(image, 0))
                .addOnSuccessListener(executor) { codes ->
                  if (session != version) return@addOnSuccessListener
                  val bounds = Rect()
                  val batch = codes.mapNotNull { code ->
                    val raw = code.rawBytes
                    val value = if (raw != null && raw.size in 380..1860 &&
                      raw[0].toInt()==69 && raw[1].toInt()==65 && raw[2].toInt()==50)
                      "B:" + Base64.encodeToString(raw,Base64.NO_WRAP)
                    else code.rawValue?.takeIf { it.startsWith("EA1:") }
                    if (value != null) code.boundingBox?.let { bounds.union(it) }
                    value
                  }.take(4)
                  if (batch.isEmpty()) crop = null
                  else if (roi == null && !bounds.isEmpty) {
                    val pad = maxOf(36, maxOf(bounds.width(),bounds.height()) / 8)
                    bounds.inset(-pad,-pad)
                    crop = Rect(maxOf(0,bounds.left) and -2,maxOf(0,bounds.top) and -2,
                      minOf(image.width,bounds.right) and -2,minOf(image.height,bounds.bottom) and -2)
                      .takeIf { !it.isEmpty && it.width()*it.height()<image.width*image.height*0.7 }
                  }
                  if (batch.isNotEmpty() && session == version) onCodes(mapOf("texts" to batch))
                }
                .addOnFailureListener { crop = null }
                .addOnCompleteListener { frame.close() }
            } catch (_: Exception) { crop = null; frame.close() }
          }
        }
        provider.bindToLifecycle(owner,CameraSelector.DEFAULT_BACK_CAMERA,preview,analysis)
      } catch (_: Exception) {
        stop()
        onFailure(emptyMap<String,Any>())
      }
    },executor)
  }

  fun stop() {
    crop = null
    version++
    release?.invoke()
    release = null
  }

  override fun onDetachedFromWindow() {
    stop()
    super.onDetachedFromWindow()
  }
}
