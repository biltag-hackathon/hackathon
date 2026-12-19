import AVFoundation
import CoreImage
import ExpoModulesCore
import UIKit

final class OpticalCamera: ExpoView, AVCaptureMetadataOutputObjectsDelegate {
  let onCodes = EventDispatcher()
  let onFailure = EventDispatcher()
  private let session = AVCaptureSession()
  private let output = AVCaptureMetadataOutput()
  private let queue = DispatchQueue(label: "esitai.optical.camera")
  private lazy var preview = AVCaptureVideoPreviewLayer(session: session)
  private var resetCrop: DispatchWorkItem?
  private var attached = false

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    preview.videoGravity = .resizeAspect
    layer.addSublayer(preview)
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    preview.frame = bounds
    switch window?.windowScene?.interfaceOrientation {
    case .landscapeLeft: preview.connection?.videoOrientation = .landscapeLeft
    case .landscapeRight: preview.connection?.videoOrientation = .landscapeRight
    case .portraitUpsideDown: preview.connection?.videoOrientation = .portraitUpsideDown
    default: preview.connection?.videoOrientation = .portrait
    }
  }

  override func didMoveToWindow() {
    super.didMoveToWindow()
    guard attached != (window != nil) else { return }
    attached = window != nil
    let capture = session
    guard attached else {
      resetCrop?.cancel()
      resetCrop = nil
      queue.async { capture.stopRunning() }
      return
    }
    if capture.inputs.isEmpty {
      guard let device = AVCaptureDevice.default(for: .video),
            let input = try? AVCaptureDeviceInput(device: device),
            capture.canAddInput(input) else { onFailure([:]); return }
      if capture.canSetSessionPreset(.hd1920x1080) { capture.sessionPreset = .hd1920x1080 }
      capture.addInput(input)
      guard capture.canAddOutput(output) else { onFailure([:]); return }
      capture.addOutput(output)
      guard output.availableMetadataObjectTypes.contains(.qr) else { onFailure([:]); return }
      output.setMetadataObjectsDelegate(self, queue: .main)
      output.metadataObjectTypes = [.qr]
    }
    output.rectOfInterest = CGRect(x: 0, y: 0, width: 1, height: 1)
    queue.async { capture.startRunning() }
  }

  // EşitAI emits one byte-mode segment. Its 4-bit mode and 16-bit length
  // precede the payload in the error-corrected codewords for versions 10+.
  static func binary(_ data: Data) -> String? {
    let b = [UInt8](data)
    guard b.count >= 3, b[0] >> 4 == 4 else { return nil }
    let length = Int(b[0] & 15) * 4096 + Int(b[1]) * 16 + Int(b[2] >> 4)
    guard (380...1860).contains(length), length + 3 <= b.count else { return nil }
    var bytes = [UInt8](repeating: 0, count: length)
    for i in 0..<length { bytes[i] = (b[i+2] << 4) | (b[i+3] >> 4) }
    guard bytes.starts(with: [69,65,50]) else { return nil }
    return "B:" + Data(bytes).base64EncodedString()
  }

  func metadataOutput(_ output: AVCaptureMetadataOutput, didOutput objects: [AVMetadataObject],
                      from connection: AVCaptureConnection) {
    guard attached else { return }
    var texts: [String] = []
    var area = CGRect.null
    for case let code as AVMetadataMachineReadableCodeObject in objects {
      if let text = code.stringValue, text.hasPrefix("EA1:") {
        texts.append(text)
      } else if let descriptor = code.descriptor as? CIQRCodeDescriptor,
                descriptor.symbolVersion >= 10, let text = Self.binary(descriptor.errorCorrectedPayload) {
        texts.append(text)
      } else { continue }
      area = area.union(code.bounds)
      if texts.count == 4 { break }
    }
    guard !texts.isEmpty else { return }
    onCodes(["texts":texts])
    if resetCrop == nil && !area.isEmpty {
      let full = CGRect(x: 0, y: 0, width: 1, height: 1)
      output.rectOfInterest = full.intersection(area.insetBy(dx: -0.08, dy: -0.08))
      let work = DispatchWorkItem { [weak self] in
        self?.output.rectOfInterest = full
        self?.resetCrop = nil
      }
      resetCrop = work
      DispatchQueue.main.asyncAfter(deadline: .now() + 0.4, execute: work)
    }
  }
}
