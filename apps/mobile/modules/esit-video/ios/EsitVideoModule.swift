import ExpoModulesCore
import AVFoundation

public class EsitVideoModule: Module {
  private var jobs = [String: () -> Void]()

  public func definition() -> ModuleDefinition {
    Name("EsitVideo")
    Constant("binaryQR") { true }
    Constant("lessonVideo") { true }
    View(OpticalCamera.self) {
      Events("onCodes", "onFailure")
    }
    AsyncFunction("convert") { (uri: String, id: String, promise: Promise) in
      guard let input = URL(string: uri), input.isFileURL else {
        promise.reject("VIDEO", "Geçersiz dosya.")
        return
      }
      let asset = AVURLAsset(url: input)
      let output = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString+".mp4")
      if id.hasPrefix("lesson-") {
        let lesson = LessonVideo(asset: asset, output: output)
        self.jobs[id] = { lesson.cancel() }
        lesson.start { success in
          DispatchQueue.main.async {
            self.jobs.removeValue(forKey: id)
            if success {
              promise.resolve(output.absoluteString)
            } else {
              promise.reject("VIDEO", "Ders videosu hazırlanamadı. Orijinal modunu dene.")
            }
          }
        }
        return
      }
      let compact = id.hasPrefix("compact-") || asset.duration.seconds > 120
      let preset = compact ? AVAssetExportPresetLowQuality : AVAssetExportPresetMediumQuality
      guard let export = AVAssetExportSession(asset: asset, presetName: preset) else {
        promise.reject("VIDEO", "Video dönüştürülemiyor.")
        return
      }
      export.outputURL = output
      export.outputFileType = .mp4
      self.jobs[id] = { export.cancelExport() }
      export.exportAsynchronously {
        DispatchQueue.main.async {
          self.jobs.removeValue(forKey: id)
          let result = AVURLAsset(url: output)
          if export.status == .completed && !result.tracks(withMediaType: .video).isEmpty &&
             (asset.tracks(withMediaType: .audio).isEmpty || !result.tracks(withMediaType: .audio).isEmpty) {
            promise.resolve(output.absoluteString)
          } else {
            try? FileManager.default.removeItem(at: output)
            promise.reject("VIDEO", "Video hazırlanamadı.")
          }
        }
      }
    }.runOnQueue(.main)
    Function("cancel") { (id: String) in
      DispatchQueue.main.async { self.jobs[id]?() }
    }
    OnDestroy {
      DispatchQueue.main.async { self.jobs.values.forEach { $0() } }
    }
  }
}
