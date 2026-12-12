import type { PortableTextBlock } from "sanity";
import type { PostData } from "@/types/post";

/**
 * Blog posts defined in code — shown alongside posts written in Sanity Studio.
 * A Studio post with the same slug replaces the one here.
 */

type Node = { h2: string } | { h3: string } | { p: string } | { ul: string[] } | { ol: string[] };

function blocks(slug: string, nodes: Node[]): PortableTextBlock[] {
  const out: PortableTextBlock[] = [];
  let n = 0;
  const block = (text: string, style: string, listItem?: "bullet" | "number") => {
    const key = `${slug}-${n++}`;
    out.push({
      _type: "block",
      _key: key,
      style,
      markDefs: [],
      ...(listItem ? { listItem, level: 1 } : {}),
      children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
    } as PortableTextBlock);
  };
  for (const node of nodes) {
    if ("h2" in node) block(node.h2, "h2");
    else if ("h3" in node) block(node.h3, "h3");
    else if ("p" in node) block(node.p, "normal");
    else if ("ul" in node) node.ul.forEach((t) => block(t, "normal", "bullet"));
    else node.ol.forEach((t) => block(t, "normal", "number"));
  }
  return out;
}

export const STATIC_POSTS: PostData[] = [
  {
    id: "static-salt-cogunluk",
    slug: "kentsel-donusumde-salt-cogunluk-kurali",
    title: "Kentsel dönüşümde salt çoğunluk kuralı: 2023 değişikliği ne getirdi?",
    excerpt:
      "6306 sayılı Kanun'daki 2023 değişikliğiyle riskli yapılarda karar için üçte iki yerine salt çoğunluk yeterli. Ne değişti, nasıl hesaplanır?",
    coverImageUrl: "/projects/zumrutbahce-sk-mine-apt.jpg",
    publishedAt: "2026-12-12",
    body: blocks("salt-cogunluk", [
      {
        p: "Kentsel dönüşümde en çok sorulan sorulardan biri, binada kaç kişinin “evet” demesi gerektiği. Uzun yıllar boyunca riskli yapılarda uygulama kararı için maliklerin üçte iki çoğunluğu aranıyordu. 2023 yılında yapılan değişiklikle bu oran salt çoğunluğa indirildi.",
      },
      { h2: "Ne değişti?" },
      {
        p: "9 Kasım 2023 tarihli Resmî Gazete'de yayımlanan 7471 sayılı Kanun, 6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun'un 6. maddesini değiştirdi. Buna göre riskli yapılarda uygulamaya ilişkin kararlar artık maliklerin hisseleri oranında salt çoğunluğuyla, yani yarıdan fazlasıyla alınabiliyor.",
      },
      { h2: "Çoğunluk nasıl hesaplanır?" },
      {
        p: "Salt çoğunluk kişi sayısına göre değil, arsa paylarına göre hesaplanır. Örneğin 10 dairelik bir binada büyük arsa payına sahip birkaç malik, daire sayısı olarak azınlıkta olsa bile çoğunluğu oluşturabilir. Bu nedenle tapudaki arsa payı bilgilerinin baştan doğru tespit edilmesi önemlidir.",
      },
      { h2: "Karara katılmayan maliklerin durumu" },
      {
        p: "Salt çoğunlukla alınan karar, karara katılmayan maliklere bildirilir. Anlaşmaya yanaşmayan maliklerin hisseleri, kanunda öngörülen usulle satışa çıkarılabilir. Değişiklikle birlikte bu satışa yalnızca binadaki diğer malikler değil, üçüncü kişiler de katılabiliyor.",
      },
      { h2: "Pratikte ne anlama geliyor?" },
      {
        ul: [
          "Dönüşüm kararları, tek tük itirazlar yüzünden yıllarca beklemiyor.",
          "Maliklerin arsa paylarının ve tapu kayıtlarının erkenden netleştirilmesi gerekiyor.",
          "Karar toplantısının ve tebligatların usulüne uygun yapılması, sonradan çıkabilecek uyuşmazlıkları önlüyor.",
        ],
      },
      {
        p: "Her bina ve her mülkiyet yapısı farklıdır. Kararı almadan önce binanızın durumunu kentsel dönüşüm alanında çalışan bir avukatla değerlendirmenizi öneririz. Hacıosmanoğlu Yapı olarak ücretsiz keşifte arsa payı ve proje seçeneklerini sizinle birlikte değerlendiriyoruz.",
      },
    ]),
  },
  {
    id: "static-riskli-yapi-tespiti",
    slug: "riskli-yapi-tespiti-nasil-yapilir",
    title: "Riskli yapı tespiti nasıl yapılır? Adım adım rehber",
    excerpt:
      "Riskli yapı tespiti kimden istenir, nasıl yapılır, sonuç nereye bildirilir ve itiraz süresi ne kadar? Bakırköy'deki malikler için adım adım anlatım.",
    coverImageUrl: "/projects/kubilay-sk-defne-apt.jpg",
    publishedAt: "2026-12-12",
    body: blocks("riskli-yapi", [
      {
        p: "Kentsel dönüşümün resmi başlangıç noktası, binanın riskli yapı olarak tespit edilmesidir. Bu tespit, 6306 sayılı Kanun kapsamında yetkilendirilmiş kuruluşlar tarafından yapılır ve tapuya işlenir. Aşağıda süreci sade bir dille adım adım anlattık.",
      },
      { h2: "1. Lisanslı kuruluşu seçin" },
      {
        p: "Riskli yapı tespitini yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından lisanslandırılmış kurum ve kuruluşlar yapabilir. Lisanslı kuruluşların listesine ve başvuru bilgilerine e-Devlet üzerindeki “Riskli Yapı Tespiti” hizmetinden ulaşabilirsiniz.",
      },
      { h2: "2. Başvuruyu yapın" },
      {
        p: "Başvuruyu binadaki maliklerden biri ya da kanuni temsilcisi yapabilir; tüm maliklerin aynı anda başvurması gerekmez. Başvuruda tapu bilgileri ve bina bilgileri istenir. Tespitin ücreti, başvuruyu yapan tarafından kuruluşla anlaşılarak ödenir.",
      },
      { h2: "3. Binada inceleme yapılır" },
      {
        p: "Kuruluşun uzmanları binayı yerinde inceler. Taşıyıcı sistemden beton numuneleri (karot) alınır, donatı durumu kontrol edilir ve zemin bilgileri değerlendirilir. Bu işlemler yönetmelikte tarif edilen esaslara göre yapılır.",
      },
      { h2: "4. Rapor hazırlanır ve onaylanır" },
      {
        p: "İnceleme sonuçlarına göre hazırlanan rapor, kontrol ve onay için ilgili il müdürlüğüne ya da yetkili idareye gönderilir. Onaylanan rapor sonucunda bina “riskli yapı” olarak belirlenirse bu durum tapu kütüğüne işlenir.",
      },
      { h2: "5. Maliklere bildirim ve itiraz" },
      {
        p: "Riskli yapı tespiti maliklere tebliğ edilir. Malikler, tebliğden itibaren 15 gün içinde tespite itiraz edebilir. İtirazlar, Bakanlık bünyesinde oluşturulan teknik heyetler tarafından incelenir. İtiraz başvurusu da e-Devlet üzerinden yapılabilir.",
      },
      { h2: "Tespitten sonra ne olur?" },
      {
        ul: [
          "Malikler, arsa payları oranında salt çoğunlukla uygulama kararı alır.",
          "Yüklenici firma ile sözleşme yapılır, proje ve ruhsat süreci başlar.",
          "Şartları sağlayan malik ve kiracılar kira yardımına başvurabilir.",
          "Bina boşaltılır, yıkım ve yeni yapının inşası başlar.",
        ],
      },
      {
        p: "Resmi tespitten önce binanız hakkında ön fikir edinmek isterseniz sitemizdeki “Binam riskli mi?” testini kullanabilir ya da ücretsiz keşif için bizimle iletişime geçebilirsiniz. Ön değerlendirme, resmi tespitin yerini tutmaz.",
      },
    ]),
  },
  {
    id: "static-kat-karsiligi",
    slug: "kat-karsiligi-sozlesmesi-dikkat-edilecek-10-madde",
    title: "Kat karşılığı sözleşmesinde dikkat edilmesi gereken 10 madde",
    excerpt:
      "Kentsel dönüşümde müteahhitle imzalanan kat karşılığı sözleşmesi, maliklerin en önemli güvencesidir. İmzadan önce kontrol etmeniz gereken 10 madde.",
    coverImageUrl: "/projects/mine-apt.jpg",
    publishedAt: "2026-12-12",
    body: blocks("kat-karsiligi", [
      {
        p: "Kat karşılığı modelde inşaat masraflarını yüklenici firma üstlenir, malikler ise yeni binadan önceden belirlenen bağımsız bölümleri alır. Bu modelde maliklerin en önemli güvencesi sözleşmedir. İmzalamadan önce aşağıdaki 10 maddeyi mutlaka kontrol edin.",
      },
      { h2: "1. Sözleşmenin şekli" },
      {
        p: "Arsa payı karşılığı inşaat sözleşmesi, taşınmaz devrini de içerdiği için noterde düzenleme şeklinde yapılmalıdır. Adi yazılı sözleşmeler ileride ciddi hak kayıplarına yol açabilir.",
      },
      { h2: "2. Paylaşım oranı ve daire listesi" },
      {
        p: "Hangi malike hangi bağımsız bölümün verileceği; kat, cephe, metrekare ve numarasıyla birlikte sözleşmede ya da ekindeki listede açıkça yazılmalıdır.",
      },
      { h2: "3. Teslim tarihi" },
      {
        p: "İnşaatın başlama ve teslim tarihleri net olmalı; “ruhsat alındıktan sonra X ay içinde” gibi ölçülebilir bir ifade kullanılmalıdır.",
      },
      { h2: "4. Gecikme cezası" },
      {
        p: "Teslim geciktiğinde yüklenicinin malike ödeyeceği aylık tazminat ya da kira bedeli sözleşmede tutar olarak belirlenmelidir.",
      },
      { h2: "5. Teknik şartname" },
      {
        p: "Beton sınıfı, yalıtım, doğrama, cephe, mutfak ve banyo malzemeleri marka ve model seviyesinde tanımlanmalıdır. “Birinci sınıf malzeme” gibi genel ifadeler yeterli değildir.",
      },
      { h2: "6. Teminat" },
      {
        p: "Yüklenicinin işi tamamlamaması riskine karşı banka teminat mektubu gibi somut bir teminat istenmelidir.",
      },
      { h2: "7. Tapu devrinin aşamalara bağlanması" },
      {
        p: "Yükleniciye verilecek arsa paylarının devri, inşaatın ilerleme seviyesine göre kademeli yapılmalıdır. Tüm payların en başta devredilmesi maliki korumasız bırakır.",
      },
      { h2: "8. Kira desteği" },
      {
        p: "Devlet kira yardımına ek olarak yüklenicinin inşaat süresince kira desteği verip vermeyeceği, veriyorsa tutarı ve süresi yazılmalıdır.",
      },
      { h2: "9. Masraflar ve vergiler" },
      {
        p: "Proje, ruhsat, yapı denetim, iskân, abonelik ve tapu masraflarını kimin karşılayacağı tek tek belirtilmelidir.",
      },
      { h2: "10. Fesih ve uyuşmazlık" },
      {
        p: "Yüklenicinin işi bırakması ya da süreyi aşması durumunda sözleşmenin nasıl feshedileceği ve uyuşmazlıkta hangi mahkemelerin yetkili olacağı düzenlenmelidir.",
      },
      { h2: "Son söz" },
      {
        p: "Sözleşmeyi imzalamadan önce kentsel dönüşüm alanında deneyimli bir avukata inceletmenizi öneririz. Hacıosmanoğlu Yapı olarak sözleşmelerimizi şeffaf şekilde hazırlıyor, tüm maddeleri maliklerle birlikte tek tek gözden geçiriyoruz.",
      },
    ]),
  },
];
