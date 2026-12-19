import ExpoModulesCore
import AVFoundation

public class EsitVideoModule: Module {
  private var jobs = [String: AVAssetExportSession]()

  public func definition() -> ModuleDefinition {
    Name("EsitVideo")
    Constant("binaryQR") { true }
    View(OpticalCamera.self) {
      Events("onCodes", "onFailure")
    }
    AsyncFunction("convert") { (uri: String, id: String, promise: Promise) in
      guard let input = URL(string: uri), input.isFileURL else {
        promise.reject("VIDEO", "Geçersiz dosya.")
        return
      }
      let asset = AVURLAsset(url: input)
      let compact = id.hasPrefix("compact-") || asset.duration.seconds > 120
      let preset = compact ? AVAssetExportPresetLowQuality : AVAssetExportPresetMediumQuality
      guard let export = AVAssetExportSession(asset: asset, presetName: preset) else {
        promise.reject("VIDEO", "Video dönüştürülemiyor.")
        return
      }
      let output = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString+".mp4")
      export.outputURL = output
      export.outputFileType = .mp4
      self.jobs[id] = export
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
      DispatchQueue.main.async { self.jobs[id]?.cancelExport() }
    }
    OnDestroy {
      DispatchQueue.main.async { self.jobs.values.forEach { $0.cancelExport() } }
    }
  }
}
