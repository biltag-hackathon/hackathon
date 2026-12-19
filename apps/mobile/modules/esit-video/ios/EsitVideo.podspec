Pod::Spec.new do |s|
  s.name = 'EsitVideo'
  s.version = '0.1.0'
  s.summary = 'EşitAI çevrimdışı video aktarımı'
  s.description = s.summary
  s.author = 'EşitAI'
  s.homepage = 'https://github.com/biltag-hackathon/hackathon'
  s.source = { :git => s.homepage + '.git' }
  s.license = 'Proprietary'
  s.platform = :ios, '16.4'
  s.swift_version = '5.9'
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.frameworks = 'AVFoundation'
  s.source_files = '**/*.swift'
end
