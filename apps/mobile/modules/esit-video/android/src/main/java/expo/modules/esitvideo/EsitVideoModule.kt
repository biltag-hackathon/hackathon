package expo.modules.esitvideo

import android.media.MediaMetadataRetriever
import android.net.Uri
import android.os.Handler
import android.os.Looper
import androidx.media3.common.MediaItem
import androidx.media3.common.MimeTypes
import androidx.media3.effect.FrameDropEffect
import androidx.media3.effect.Presentation
import androidx.media3.transformer.*
import expo.modules.kotlin.Promise
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File

@androidx.media3.common.util.UnstableApi
class EsitVideoModule : Module() {
  private val main = Handler(Looper.getMainLooper())
  private val jobs = mutableMapOf<String, () -> Unit>()

  override fun definition() = ModuleDefinition {
    Name("EsitVideo")
    View(OpticalCamera::class) {
      Events("onCodes","onFailure")
      OnViewDestroys { view -> view.stop() }
    }
    AsyncFunction("convert") { uri: String, id: String, promise: Promise ->
      val context = requireNotNull(appContext.reactContext)
      val input = Uri.parse(uri)
      require(input.scheme == "file")
      val metadata = MediaMetadataRetriever()
      val audio = try {
        metadata.setDataSource(context, input)
        metadata.extractMetadata(MediaMetadataRetriever.METADATA_KEY_HAS_AUDIO) == "yes"
      } finally { metadata.release() }
      val output = File.createTempFile("esitai-qr-", ".mp4", context.cacheDir)
      main.post {
        fun fail(error: Throwable) {
          jobs.remove(id)
          output.delete()
          promise.reject("VIDEO", "Video hazırlanamadı.", error)
        }
        try {
          val item = MediaItem.Builder().setUri(input)
          val video = EditedMediaItem.Builder(item.build()).setEffects(Effects(emptyList(), listOf(
            Presentation.createForShortSide(360), FrameDropEffect.createDefaultFrameDropEffect(18f)
          ))).build()
          val encoder = DefaultEncoderFactory.Builder(context)
            .setRequestedVideoEncoderSettings(VideoEncoderSettings.Builder().setBitrate(360000).build()).build()
          val transformer = Transformer.Builder(context)
            .setEncoderFactory(encoder)
            .setVideoMimeType(MimeTypes.VIDEO_H264)
            .setAudioMimeType(MimeTypes.AUDIO_AAC)
            .addListener(object : Transformer.Listener {
              override fun onCompleted(composition: Composition, result: ExportResult) {
                if (jobs.remove(id) == null) return
                if (result.videoFrameCount < 1 || (audio && result.audioMimeType == null)) {
                  fail(IllegalStateException("Eksik medya izi"))
                } else promise.resolve(Uri.fromFile(output).toString())
              }
              override fun onError(composition: Composition, result: ExportResult, error: ExportException) {
                if (jobs.containsKey(id)) fail(error)
              }
            }).build()
          jobs[id] = { transformer.cancel(); fail(IllegalStateException("İptal")) }
          transformer.start(video,output.absolutePath)
        } catch (e: Exception) { fail(e) }
      }
    }
    Function("cancel") { id: String -> main.post { jobs[id]?.invoke() }; Unit }
    OnDestroy { main.post { jobs.values.toList().forEach { it() } } }
  }
}
