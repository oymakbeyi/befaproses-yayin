const n="__DEGER__";function o(l){for(const i of document.querySelectorAll("[data-cagri-dinamik] a[data-sablon]")){const a=i.dataset.sablon;i.href=l?a.replaceAll(n,encodeURIComponent(l)):i.dataset.statik??a.replaceAll(n,"")}}const e=(l,i)=>`Merhaba,

${l}

${i.map(a=>a.endsWith("?")||a.includes(n)?a:`${a}:`).join(`
`)}

Firma:
İl:
Telefon:
`,s=["Akışkan","Hat çapı","Basınç","Ölçüm aralığı"];e("Uygulamamız için uygun ölçüm cihazını seçmek istiyoruz.",["Sektör ve uygulama",...s]);e("Cihazlarımız için sahada kalibrasyon ayarı talep ediyoruz.",["Cihaz tipi","Marka / model","Adet","Kullanıldığı uygulama","Cihazın bulunduğu il"]);e("Uygulamamız için cihaz seçimi konusunda destek istiyoruz.",["Ölçülecek büyüklük (akış, seviye, basınç, sıcaklık, analiz)",...s]);e("Sahada destek talep ediyoruz.",["İhtiyaç (montaj, devreye alma, servis, bakım, yedek parça, eğitim)","Cihaz tipi ve modeli","Kısa açıklama","Tesisin bulunduğu il"]);e("Uygulamamız için teklif rica ediyoruz.",["Ölçülecek büyüklük (akış, seviye, basınç, sıcaklık, analiz)",...s]);e("Uygulamamız için uygun ölçüm cihazını seçmek istiyoruz.",[n,"Ölçüm aralığı","Adet"]);e("Uygulamamız için uygun ölçüm cihazını seçmek istiyoruz.",["Ölçülecek büyüklük (akış, seviye, basınç, sıcaklık, analiz)",...s]);export{n as D,o as c};
