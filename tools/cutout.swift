// Cuts the product out of a photo with macOS Vision (built in, offline).
// swift tools/cutout.swift <outdir> <file> <file> ...
import Foundation
import Vision
import CoreImage
import AppKit
let a = CommandLine.arguments; let out = a[1]; let ctx = CIContext()
for f in a.dropFirst(2) {
  autoreleasepool {
    let url = URL(fileURLWithPath: f)
    guard let ci = CIImage(contentsOf: url) else { return }
    let h = VNImageRequestHandler(ciImage: ci); let r = VNGenerateForegroundInstanceMaskRequest()
    do { try h.perform([r]); guard let o = r.results?.first else { print("none \(f)"); return }
      let b = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: true)
      let c = CIImage(cvPixelBuffer: b); let n = url.deletingPathExtension().lastPathComponent
      try ctx.writePNGRepresentation(of: c, to: URL(fileURLWithPath: "\(out)/\(n).png"), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    } catch { print("err \(f) \(error)") }
  }
}
