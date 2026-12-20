import AVFoundation

// Read and encode incrementally. Both tracks use the original asset timeline.
final class LessonVideo {
  private let queue = DispatchQueue(label: "esitai.lesson.encode", qos: .userInitiated)
  private let asset: AVAsset
  private let output: URL
  private var reader: AVAssetReader?
  private var writer: AVAssetWriter?
  private var pending = 0
  private var completion: ((Bool) -> Void)?
  private enum Failure: Error { case unsupported }

  init(asset: AVAsset, output: URL) {
    self.asset = asset
    self.output = output
  }

  func start(_ done: @escaping (Bool) -> Void) {
    queue.async {
      self.completion = done
      do { try self.encode() } catch { self.finish(false) }
    }
  }

  func cancel() {
    queue.async { self.finish(false) }
  }

  private func finish(_ success: Bool) {
    guard let done = completion else { return }
    completion = nil
    if !success {
      reader?.cancelReading()
      if writer?.status == .writing { writer?.cancelWriting() }
      try? FileManager.default.removeItem(at: output)
    }
    reader = nil
    writer = nil
    done(success)
  }

  private func encode() throws {
    guard let track = asset.tracks(withMediaType: .video).first else { throw Failure.unsupported }
    let bounds = CGRect(origin: .zero, size: track.naturalSize).applying(track.preferredTransform)
    guard bounds.width > 0, bounds.height > 0 else { throw Failure.unsupported }
    let scale = min(1, 512 / max(bounds.width, bounds.height))
    func even(_ value: CGFloat) -> CGFloat { max(1, (value * scale / 2).rounded()) * 2 }
    let size = CGSize(width: even(bounds.width), height: even(bounds.height))
    let transform = track.preferredTransform
      .concatenating(CGAffineTransform(translationX: -bounds.minX, y: -bounds.minY))
      .concatenating(CGAffineTransform(scaleX: size.width / bounds.width, y: size.height / bounds.height))
    let layer = AVMutableVideoCompositionLayerInstruction(assetTrack: track)
    layer.setTransform(transform, at: .zero)
    let instruction = AVMutableVideoCompositionInstruction()
    instruction.timeRange = CMTimeRange(start: .zero, duration: asset.duration)
    instruction.layerInstructions = [layer]
    let composition = AVMutableVideoComposition()
    composition.renderSize = size
    composition.frameDuration = CMTime(value: 1, timescale: 5)
    composition.instructions = [instruction]
    let video = AVAssetReaderVideoCompositionOutput(videoTracks: [track], videoSettings: [
      kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange
    ])
    video.videoComposition = composition
    let source = try AVAssetReader(asset: asset)
    reader = source
    let target = try AVAssetWriter(outputURL: output, fileType: .mp4)
    writer = target
    var streams: [(AVAssetReaderOutput, AVAssetWriterInput)] = []
    func connect(_ from: AVAssetReaderOutput, _ settings: [String: Any]) throws {
      let to = AVAssetWriterInput(mediaType: from.mediaType, outputSettings: settings)
      guard source.canAdd(from), target.canAdd(to) else { throw Failure.unsupported }
      from.alwaysCopiesSampleData = false
      source.add(from)
      target.add(to)
      streams.append((from, to))
    }
    try connect(video, [
      AVVideoCodecKey: AVVideoCodecType.h264,
      AVVideoWidthKey: Int(size.width), AVVideoHeightKey: Int(size.height),
      AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: 44000, AVVideoExpectedSourceFrameRateKey: 5,
        AVVideoMaxKeyFrameIntervalKey: 50
      ]
    ])
    if let sound = asset.tracks(withMediaType: .audio).first {
      let audio = AVAssetReaderAudioMixOutput(audioTracks: [sound], audioSettings: [
        AVFormatIDKey: kAudioFormatLinearPCM, AVLinearPCMBitDepthKey: 16,
        AVLinearPCMIsFloatKey: false, AVLinearPCMIsNonInterleaved: false,
        AVNumberOfChannelsKey: 1, AVSampleRateKey: 24000
      ])
      try connect(audio, [
        AVFormatIDKey: kAudioFormatMPEG4AAC, AVNumberOfChannelsKey: 1,
        AVSampleRateKey: 24000, AVEncoderBitRateKey: 28000
      ])
    }
    guard source.startReading(), target.startWriting() else { throw Failure.unsupported }
    target.startSession(atSourceTime: .zero)
    pending = streams.count
    for (from, to) in streams {
      to.requestMediaDataWhenReady(on: queue) { [weak self, weak to] in
        guard let self, let to, self.completion != nil else { return }
        while to.isReadyForMoreMediaData {
          guard let sample = from.copyNextSampleBuffer() else {
            to.markAsFinished()
            self.endTrack()
            return
          }
          if !to.append(sample) { self.finish(false); return }
        }
      }
    }
  }

  private func endTrack() {
    pending -= 1
    guard pending == 0 else { return }
    guard reader?.status == .completed, let writer else { finish(false); return }
    writer.endSession(atSourceTime: asset.duration)
    writer.finishWriting {
      self.queue.async {
        guard writer.status == .completed else { self.finish(false); return }
        let result = AVURLAsset(url: self.output)
        let hasSound = !self.asset.tracks(withMediaType: .audio).isEmpty
        self.finish(!result.tracks(withMediaType: .video).isEmpty &&
          (!hasSound || !result.tracks(withMediaType: .audio).isEmpty) &&
          abs(result.duration.seconds - self.asset.duration.seconds) < 1)
      }
    }
  }
}
