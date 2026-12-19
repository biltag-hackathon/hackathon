# Graphify

- Kullanıcı `/graphify` yazdığında önce kurulu Graphify becerisini oku ve uygula.
- Her proje adımının başında grafiğin güncelliğini kontrol et. Grafik yoksa Graphify ile oluştur. Değişiklik varsa sorgudan önce artımlı güncelle.
- Projeyi araştırırken önce `graphify query "konu" --budget 600` kullan. Gerekirse sorguyu daralt veya bütçeyi artır. Yalnızca ilgili kaynak satırlarını okuyarak bulguları doğrula. Sonuç eksikse hedefli dosya araması yap.
- Her adım sonunda eklenen, değişen ve silinen dosyaları kontrol et. Graphify becerisinin `/graphify . --update` akışıyla yalnızca değişiklikleri işle. Markdown belgelerinde anlamsal bağlantıları da güncelle. Kod güncellemesi tek başına yeterli olmayabilir.
- Değişiklik kontrolünde `new_files`, `new_total` ve `deleted_files` alanlarını kullan. Değişiklik yoksa yeniden üretimi atla. Güncelleme sonrası ilgili konuyu kısa bir sorguyla doğrula.
