package expo.modules.esitvideo

import android.content.Context
import android.media.MediaCodecInfo
import android.media.MediaCodecList
import android.media.MediaFormat
import android.media.MediaMetadataRetriever
import android.media.metrics.LogSessionId
import android.os.Build
import androidx.media3.common.Format
import androidx.media3.common.audio.ChannelMixingAudioProcessor
import androidx.media3.common.audio.ChannelMixingMatrix
import androidx.media3.common.audio.SonicAudioProcessor
import androidx.media3.effect.FrameDropEffect
import androidx.media3.effect.Presentation
import androidx.media3.transformer.AudioEncoderSettings
import androidx.media3.transformer.Codec
import androidx.media3.transformer.DefaultEncoderFactory
import androidx.media3.transformer.Effects
import androidx.media3.transformer.VideoEncoderSettings
import kotlin.math.roundToInt
import kotlin.math.sqrt

@androidx.media3.common.util.UnstableApi
internal class LessonVideo(metadata: MediaMetadataRetriever) {
  val effects: Effects
  private val constantRate: Boolean

  init {
    val width = requireNotNull(metadata.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH)).toInt()
    val height = requireNotNull(metadata.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT)).toInt()
    val rotation = metadata.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_ROTATION)?.toIntOrNull() ?: 0
    require(width > 0 && height > 0)
    var scale = minOf(1.0, 512.0 / maxOf(width, height))
    fun even(n: Int) = maxOf(1, (n * scale / 2).roundToInt()) * 2
    // From Android 12, VBR can raise a 44 kb/s request to over 440 kb/s.
    // Only reduce the pixel budget on devices without a matching CBR encoder.
    val probe = MediaFormat.createVideoFormat("video/avc", even(width), even(height)).apply {
      setInteger(MediaFormat.KEY_BITRATE_MODE, MediaCodecInfo.EncoderCapabilities.BITRATE_MODE_CBR)
      setInteger(MediaFormat.KEY_BIT_RATE, 44000)
      setInteger(MediaFormat.KEY_FRAME_RATE, 5)
      setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface)
    }
    constantRate = Build.VERSION.SDK_INT >= 31 && runCatching {
      MediaCodecList(MediaCodecList.REGULAR_CODECS).findEncoderForFormat(probe) != null
    }.getOrDefault(false)
    if (Build.VERSION.SDK_INT >= 31 && !constantRate) {
      scale = minOf(scale, sqrt(69696.0 / width / height))
    }
    val rotated = rotation % 180 != 0
    val resize = Presentation.createForWidthAndHeight(
      even(if (rotated) height else width), even(if (rotated) width else height),
      Presentation.LAYOUT_SCALE_TO_FIT
    )
    // Mix before resampling so the AAC encoder spends its budget on one voice track.
    val mono = ChannelMixingAudioProcessor().apply {
      for (channels in 1..8) {
        putChannelMixingMatrix(ChannelMixingMatrix(channels, 1, FloatArray(channels) { 1f / channels }))
      }
    }
    val speech = SonicAudioProcessor().apply { setOutputSampleRateHz(24000) }
    effects = Effects(listOf(mono, speech), listOf(FrameDropEffect.createDefaultFrameDropEffect(5f), resize))
  }

  fun encoder(context: Context): Codec.EncoderFactory {
    val factory = DefaultEncoderFactory.Builder(context)
      .setRequestedVideoEncoderSettings(VideoEncoderSettings.Builder()
        .apply { if (constantRate) setBitrateMode(MediaCodecInfo.EncoderCapabilities.BITRATE_MODE_CBR) }
        .setBitrate(44000).setiFrameIntervalSeconds(10f).build())
      .setRequestedAudioEncoderSettings(AudioEncoderSettings.Builder().setBitrate(28000).build())
      .build()
    return object : Codec.EncoderFactory by factory {
      override fun createForVideoEncoding(format: Format, logSessionId: LogSessionId?): Codec {
        // Media3 still passes the source frame rate after FrameDropEffect.
        return factory.createForVideoEncoding(format.buildUpon().setFrameRate(5f).build(), logSessionId)
      }
    }
  }
}
