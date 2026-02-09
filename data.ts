import { ServiceItem, FaqItem, ClientItem } from './types';

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Sınır Tespiti (Aplikasyon)",
    description: "Parsel köşe noktalarının zemine hassas bir şekilde işaretlenmesi ve sınırların belirlenmesi.",
    imageUrl: "https://picsum.photos/400/300?random=1"
  },
  {
    id: 2,
    title: "Cins Değişikliği",
    description: "Tapu kütüğünde kayıtlı taşınmazın cinsinin yapılı hale getirilmesi veya irtifak haklarının tesisi.",
    imageUrl: "https://picsum.photos/400/300?random=2"
  },
  {
    id: 3,
    title: "İmar Uygulamaları",
    description: "İmar kanunu çerçevesinde mülkiyet sorunlarının çözümü ve yapı kayıt belgesi süreçleri.",
    imageUrl: "https://picsum.photos/400/300?random=3"
  },
  {
    id: 4,
    title: "Plankote Harita",
    description: "Mimari projelere altlık teşkil eden, arazinin topografik yapısını gösteren detaylı haritalar.",
    imageUrl: "https://picsum.photos/400/300?random=4"
  },
  {
    id: 5,
    title: "TUS Hizmetleri",
    description: "Yapının projeye uygun olarak aplike edilmesinden sorumlu fenni mesuliyet hizmetleri.",
    imageUrl: "https://picsum.photos/400/300?random=5"
  },
  {
    id: 6,
    title: "Yapı Aplikasyon Projesi",
    description: "Yapının arsa üzerindeki konumunu belirleyen ve ruhsat aşamasında zorunlu olan proje.",
    imageUrl: "https://picsum.photos/400/300?random=6"
  },
  {
    id: 7,
    title: "Parselasyon",
    description: "Ham arazilerin imar parsellerine dönüştürülmesi ve düzenleme ortaklık payı hesapları.",
    imageUrl: "https://picsum.photos/400/300?random=7"
  },
  {
    id: 8,
    title: "Temel Vizesi",
    description: "Yapı inşaatının temel ve su basman seviyelerinin projesine uygunluğunun onayı.",
    imageUrl: "https://picsum.photos/400/300?random=8"
  },
  {
    id: 9,
    title: "Röperli Kroki",
    description: "Yapının parsel içerisindeki konumunu ölçüleri ile gösteren teknik belge.",
    imageUrl: "https://picsum.photos/400/300?random=9"
  },
  {
    id: 10,
    title: "Halihazır Harita",
    description: "Mevcut durumun, yapıların ve yer şekillerinin ölçülerek haritaya aktarılması.",
    imageUrl: "https://picsum.photos/400/300?random=10"
  },
  {
    id: 11,
    title: "3B Yapı Modelleme",
    description: "Yapıların dijital ikizlerinin oluşturulması ve 3 boyutlu modelleme hizmetleri.",
    imageUrl: "https://picsum.photos/400/300?random=11"
  },
  {
    id: 12,
    title: "Teknik Danışmanlık",
    description: "Gayrimenkul geliştirme ve hukuki süreçlerde teknik harita mühendisliği danışmanlığı.",
    imageUrl: "https://picsum.photos/400/300?random=12"
  }
];

export const faqs: FaqItem[] = [
  {
    question: "Cins değişikliği işlemi nasıl yapılır?",
    answer: "Tapuda arsa, tarla vb. vasıfta görünen taşınmazın üzerine yapı yapıldıktan sonra 'bina' vasfına dönüştürülmesi işlemidir. LİHKAB veya yetkili bürolarca hazırlanan dosya ile Kadastro ve Tapu müdürlüklerinde işlem yürütülür."
  },
  {
    question: "Yapı aplikasyon projesi nedir?",
    answer: "Mimari projeye esas teşkil eden, yapının parsel üzerindeki köşe koordinatlarını ve kotlarını gösteren, harita mühendislerince hazırlanan ve ruhsat eki olan projedir."
  },
  {
    question: "Parsel sınırlarını nasıl öğrenirim?",
    answer: "Lisanslı Harita Kadastro Büroları (LİHKAB) veya serbest harita mühendisliği bürolarına başvurarak 'Aplikasyon' işlemi talep edebilir, sınırlarınızın yerinde kazıklarla işaretlenmesini sağlayabilirsiniz."
  },
  {
    question: "Röperli kroki ne zaman gerekir?",
    answer: "Genellikle yapı kullanma izin belgesi (iskan) aşamasında veya kat irtifakı/kat mülkiyeti kurulumu sırasında yapının projesine uygun oturduğunun tespiti için istenir."
  },
  {
    question: "Halihazır harita hangi durumlarda istenir?",
    answer: "İmar planı çalışmalarında, altyapı projelerinde, kamulaştırma işlemlerinde ve büyük ölçekli inşaat projelerinin ruhsat süreçlerinde arazinin mevcut durumunu görmek için zorunludur."
  },
  {
    question: "TUS hizmeti nedir?",
    answer: "Teknik Uygulama Sorumluluğu (TUS); yapının projesine uygun olarak zemine aplikasyonunun yapıldığını denetleyen ve ilgili idareye karşı sorumlu olan mühendislik hizmetidir."
  },
  {
    question: "İş teslim süresi ortalama ne kadar?",
    answer: "İşin niteliğine (arazi büyüklüğü, işlem türü, resmi kurum onay süreçleri) göre değişmekle birlikte, basit ölçümler 1-2 iş günü, onay gerektiren projeler 1-3 hafta sürebilmektedir."
  },
  {
    question: "Teklif almak için hangi belgeler gerekir?",
    answer: "Genellikle tapu senedi fotokopisi, varsa eski çap/kroki örneği ve talep edilen işlemin ne olduğunun belirtilmesi, doğru fiyatlandırma için yeterlidir."
  }
];

export const clients: ClientItem[] = [
  { id: 1, name: "İlçe Belediyesi", logoPlaceholder: "BELEDİYE" },
  { id: 2, name: "ABC İnşaat A.Ş.", logoPlaceholder: "XYZ YAPI" },
  { id: 3, name: "Karayolları Md.", logoPlaceholder: "KGM" },
  { id: 4, name: "DSİ Bölge Md.", logoPlaceholder: "DSİ" },
  { id: 5, name: "Global Enerji", logoPlaceholder: "ENERJİ" },
  { id: 6, name: "TOKİ Projesi", logoPlaceholder: "TOKİ" },
];