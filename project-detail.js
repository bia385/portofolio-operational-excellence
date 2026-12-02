const projects = {
     'analisis-pizza': {
        title: 'Analisis Kinerja Penjualan F&B & Pengembangan Dashboard Interaktif ',
        category: 'Microsoft Excel',
        technologies: 'Microsoft Excel · Data Cleaning · PivotTable · Excel Formulas · KPI Monitoring · Sales Analysis · Data Visualization · Interactive Dashboard',
        image: 'images/pizza.png',
        imageAlt: 'Dasbor analisis Kinerja Penjualan F&B',
        previewTitle: 'Pratinjau dasbor penjualan pizza',
        previewCaption: 'Dasbor Excel yang merangkum KPI, pizza terlaris, tren pendapatan bulanan, serta penjualan menurut kategori dan ukuran.',
        highlights: [
            {
                title: 'Project Overview',
                description: 'Menggunakan Microsoft Excel dengan fitur PivotTable, Excel Formulas, Charts, dan Slicers untuk mengolah serta menganalisis data transaksi penjualan F&B. Proyek berfokus pada pemantauan KPI penjualan, analisis tren pendapatan, evaluasi performa produk, dan pengembangan dashboard interaktif untuk menyajikan business insights.'
            },
            {
                title: 'Problem',
                description: [
                    'Data transaksi penjualan belum terstruktur secara sistematis untuk memantau performa bisnis, fluktuasi permintaan, serta kontribusi tiap produk maupun ukuran terhadap pendapatan.',
                    'Tanpa pemantauan KPI dan visualisasi yang terstruktur, evaluasi tren bulanan, identifikasi produk unggulan, serta perencanaan kapasitas/kebutuhan operasional menjadi kurang optimal.',
                    'Fokus evaluasi diarahkan pada empat pertanyaan utama:',
                    'Bagaimana tren pendapatan dan jumlah pesanan dari bulan ke bulan?',
                    'Produk dan kategori mana yang menyumbang pendapatan serta volume tertinggi?',
                    'Bagaimana sebaran penjualan berdasarkan variasi ukuran produk?',
                    'Kapan periode puncak (tertinggi) dan terendah penjualan terjadi?'
                ]
            },
            {
                title: 'Action',
                description: [
                    'Membersihkan, memvalidasi, dan menstandarkan data transaksi penjualan F&B menggunakan Microsoft Excel untuk memastikan kualitas dan konsistensi data sebelum dianalisis.',
                    'Mengolah dan mengelompokkan data menggunakan PivotTable dan formula Excel untuk menghitung KPI utama: Total Revenue, Total Orders, dan Average Order Value (AOV).',
                    'Menganalisis tren penjualan bulanan, pola permintaan, serta kontribusi berdasarkan kategori produk, variasi ukuran, dan peringkat produk terlaris guna memetakan performa tiap segmen.',
                    'Membangun dashboard interaktif dengan PivotTable, Slicers, Line Chart, dan Bar Chart agar pemantauan KPI, evaluasi tren, serta identifikasi peluang perbaikan operasional dan penjualan dapat dilakukan secara cepat.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Menyajikan ringkasan kinerja penjualan dari 21.350 pesanan dengan total pendapatan $817.860,05 dan Average Order Value (AOV) sebesar $38,31.',
                    'Memetakan 10 produk pizza terlaris (termasuk The Barbecue Chicken Pizza) sebagai dasar evaluasi performa menu dan prioritas ketersediaan/operasional.',
                    'Menguraikan kontribusi pendapatan berdasarkan kategori dan ukuran produk untuk melihat segmen paling dominan.',
                    'Memetakan fluktuasi pendapatan bulanan serta periode puncak dan terendah sebagai rujukan evaluasi performa, perencanaan kapasitas operasional, dan strategi penjualan.'
                ]
            }
        ]

    },

    'retail-analysis': {
        title: 'Analisis Kinerja Bisnis, Performa Operasional & Dashboard Monitoring Ritel ',
        category: 'POWER BI',
        technologies: 'Power BI · Power Query · DAX · Microsoft Excel · Data Cleaning · Data Transformation · Data Modeling · KPI Monitoring · Business Performance Analysis · Dashboard Development',
        description: 'Menganalisis kinerja operasional dan profitabilitas ritel berdasarkan penjualan, keuntungan, produk, pelanggan, wilayah, dan periode waktu.',
        image: 'images/retail.png',
        imageAlt: 'Dasbor kinerja bisnis ritel dengan grafik penjualan dan laba',
        previewTitle: 'Pratinjau gambar dasbor',
        previewCaption: 'Pratinjau visual dasbor kinerja ritel.',
        highlights: [
            {
                title: 'Project Overview',
                description: 'Melakukan analisis kinerja bisnis ritel menggunakan Power BI terhadap 9.994 baris data transaksi untuk mengevaluasi performa penjualan, profitabilitas, kategori produk, pelanggan, dan wilayah. Proyek ini berfokus pada pengembangan KPI, identifikasi pola kinerja bisnis, serta visualisasi hasil analisis melalui dashboard interaktif sebagai dasar monitoring dan evaluasi performa perusahaan.'
            },
            {
                title: 'Problem',
                description: [
                    'Evaluasi kinerja bisnis tidak cukup hanya melihat total penjualan, melainkan memerlukan pemantauan profitabilitas, kontribusi kategori produk, serta distribusi performa antarwilayah agar keputusan komersial dan operasional lebih terarah.',
                    'Penerapan strategi diskon dan perbedaan performa antarproduk maupun wilayah dapat memengaruhi margin keuntungan serta efektivitas eksekusi bisnis jika tidak dipantau secara terukur.',
                    'Analisis ini diarahkan untuk menjawab empat fokus utama:',
                    'Bagaimana pemantauan KPI penjualan, profitabilitas, dan margin keuntungan secara sistematis?',
                    'Kategori produk mana yang menyumbang penjualan tertinggi dan keuntungan terbesar?',
                    'Bagaimana distribusi performa bisnis serta kontribusi segmen berdasarkan wilayah dan pelanggan?',
                    'Bagaimana hubungan antara tingkat diskon dan profitabilitas terhadap efektivitas kinerja bisnis?'
                ]
            },
            {
                title: 'Action',
                description: [
                    'Membersihkan, memvalidasi, dan mentransformasikan 9.994 baris data transaksi menggunakan Power Query untuk menjaga akurasi, konsistensi, dan keandalan data sebelum pemodelan serta analisis.',
                    'Merancang metrik Key Performance Indicators (KPI) menggunakan DAX mencakup Total Sales, Total Profit, Total Orders, dan Profit Margin untuk memantau performa bisnis secara konsisten.',
                    'Melakukan analisis eksploratif dan komparatif lintas kategori produk, wilayah, dan segmen pelanggan guna mengidentifikasi kesenjangan performa serta pola distribusi bisnis.',
                    'Menganalisis hubungan pemberian diskon dengan tingkat profitabilitas untuk mendeteksi pola diskon yang berpotensi menekan margin keuntungan.',
                    'Membangun dashboard interaktif di Power BI dengan tampilan KPI, grafik tren, dan perbandingan wilayah maupun produk guna mempermudah monitoring rutin, evaluasi proses/strategi, serta pelaporan kinerja.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Menghasilkan dashboard interaktif berbasis 9.994 baris data transaksi yang mempermudah pemantauan KPI penjualan, profitabilitas, dan margin keuntungan secara terpusat.',
                    'Mengidentifikasi Furniture sebagai kategori dengan volume penjualan tertinggi, Technology sebagai kategori dengan kontribusi profit terbesar, dan West sebagai wilayah dengan konsentrasi pasar tertinggi.',
                    'Menghasilkan perbandingan performa antarproduk dan wilayah untuk membantu evaluasi strategi penjualan, penataan penawaran/diskon, serta identifikasi area yang perlu perbaikan.',
                    'Menyediakan visualisasi KPI dan insight terstruktur untuk mendukung perbaikan margin profitabilitas serta pengambilan keputusan berbasis data.'
                ]
            
                }
        ]

    },

    'imdb-data-cleaning': {
        title: 'Data Quality Management & Standardization Workflow (IMDb Dataset)',
        category: 'Google Spreadsheet',
        technologies: 'Pembersihan Data ',
        image: 'images/IMDB.png',
        imageAlt: 'Dataset yang telah dilakukan cleaning data',
        previewTitle: 'Pratinjau gambar data tabel',
        previewCaption: 'Pratinjau dataset yang telah dibersihkan.',
        highlights: [
            {
                title: 'Project Overview',
                description: 'Melakukan pengelolaan dan peningkatan kualitas dataset IMDb tahun 2019 menggunakan Google Sheets melalui proses pemeriksaan, pembersihan, dan standardisasi data. Proyek ini berfokus pada penanganan duplikasi, nilai yang hilang, inkonsistensi format, dan anomali untuk menghasilkan dataset yang lebih terstruktur dan siap digunakan dalam proses analisis.'
            },
            {
                title: 'Problem',
                description: [
                    'Data mentah yang berasal dari pencatatan multi-entri rentan mengalami duplikasi, nilai yang hilang (missing values), inkonsistensi format penulisan maupun tanggal, serta struktur kolom yang tidak seragam.',
                    'Tanpa proses standardisasi dan aturan validasi yang baku, proses rekapitulasi, pelaporan kinerja, dan analisis tren berisiko menghasilkan bias atau kesalahan pengambilan keputusan.',
                    'Proyek ini difokuskan untuk membangun alur pengendalian kualitas data (data quality control) agar dataset terstruktur, konsisten, dan siap diolah lebih lanjut.'
                ]
            },
                {
                title: 'Action',
                description: [
                    'Melakukan data profiling menyeluruh pada dataset IMDb tahun 2019 menggunakan Google Sheets untuk memetakan tingkat duplikasi, missing values, ketidaksesuaian format, serta anomali pencatatan.',
                    'Mengaplikasikan fungsi dan formula Google Sheets untuk membersihkan data duplikat, menangani nilai yang hilang secara sistematis, serta menyeragamkan format teks, angka, dan tanggal.',
                    'Menerapkan mekanisme data validation dan aturan standardisasi format pada kolom-kolom kunci guna mencegah kesalahan input berulang dan menjaga keseragaman struktur tabel.',
                    'Melakukan audit dan verifikasi ulang (quality check) pasca-pembersihan untuk memastikan seluruh entri memenuhi standar kelayakan sebelum masuk ke tahap pelaporan atau analisis lanjutan.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Menghasilkan dataset terstandardisasi yang bebas dari duplikasi berlebih dan inkonsistensi format penulisan maupun tanggal.',
                    'Meningkatkan keteraturan struktur dan integritas data sehingga proses pencarian, agregasi, dan pelaporan dapat berjalan lebih cepat serta minim kesalahan manual.',
                    'Menyediakan fondasi data yang tervalidasi dan akurat sebagai acuan untuk analisis tren, pemantauan performa, maupun evaluasi berbasis data.'
                ]
            }
        ]

    },

    'e-commerce-sales-analysis': {
        title: 'Analisis Data Transaksi, Profitabilitas & Evaluasi Kinerja E-Commerce',
        category: 'Microsoft Excel & SQL',
        technologies: ' PostgreSQL · SQL · Microsoft Excel · Data Cleaning · Data Preparation · Database Management · Exploratory Data Analysis (EDA) · Data Aggregation · Business Performance Analysis · Profitability Analysis · Data Reporting',
        image: 'images/report 2.png',
        imageAlt: 'Gambaran umum proyek analisis transaksi',
        previewTitle: 'Pratinjau gambar dasbor',
        previewCaption: 'Pratinjau visual gambaran umum proyek analisis data transaksi',
        highlights: [
            {
                title: 'Projek Overview',
                description: 'Proyek ini berfokus pada pengolahan dan analisis 5.000 catatan transaksi e-commerce menggunakan PostgreSQL, SQL, dan Microsoft Excel untuk mengevaluasi kinerja penjualan, profitabilitas kategori produk, perilaku transaksi pelanggan, performa regional, serta preferensi metode pembayaran. Seluruh temuan disusun menjadi laporan presentasi yang terstruktur menggunakan Microsoft PowerPoint agar mudah dipahami oleh pemangku kepentingan bisnis dan operasional.'
            },
            {
                title: 'Problem',
                description: [
                    'Data transaksi sebanyak 5.000 catatan mencakup informasi penjualan, pelanggan, kategori produk, wilayah, dan metode pembayaran yang perlu diolah secara sistematis untuk melihat performa bisnis secara menyeluruh.',
                    'Tanpa evaluasi terstruktur terhadap pendapatan, profitabilitas, wilayah, dan pola transaksi, identifikasi segmen paling menguntungkan, kesenjangan performa antarwilayah, serta peluang perbaikan operasional menjadi kurang optimal.'
                ]
            },
            {
                title: 'Action',
                description: [
                    'Menyiapkan, membersihkan, dan mengimpor 5.000 baris data transaksi ke dalam PostgreSQL untuk membangun struktur data yang rapi dan siap dianalisis.',
                    'Menulis query SQL untuk memfilter, mengelompokkan, dan mengagregasi data guna menghitung metrik utama: Total Sales, Total Transactions, dan Average Transaction Value (ATV).',
                    'Melakukan analisis komparatif lintas kategori produk, wilayah penjualan, metode pembayaran, dan tingkat keuntungan untuk membandingkan kontribusi pendapatan terhadap profitabilitas tiap segmen.',
                    'Menganalisis pola pengeluaran pelanggan serta distribusi transaksi guna menangkap tren perilaku transaksi dan variasi performa antarwilayah.',
                    'Menyusun hasil analisis kuantitatif, insight, dan rekomendasi ke dalam laporan terstruktur di Microsoft PowerPoint untuk mendukung evaluasi kinerja dan pengambilan keputusan.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Menganalisis 5.000 transaksi dengan total penjualan Rp533,67 juta dan Average Transaction Value (ATV) sebesar Rp106.733,20.',
                    'Mengidentifikasi Home Decor sebagai kategori dengan penjualan tertinggi (Rp57,23 juta) dan Furniture sebagai penyumbang keuntungan tertinggi (Rp8,69 juta), menunjukkan perbedaan antara volume penjualan dan margin profitabilitas.',
                    'Memetakan North Region sebagai wilayah dengan performa penjualan tertinggi berdasarkan analisis komparatif regional.',
                    'Menghasilkan laporan terstruktur yang merangkum KPI, kontribusi kategori, profitabilitas, dan pola transaksi sebagai acuan evaluasi operasional, strategi penjualan, serta perbaikan berbasis data.'
                ]
            }
        ]
    },

    'kost-rental-data-analysis': {
        title: 'Analisis Pasar, Benchmarking Wilayah & Evaluasi Variasi Data',
        category: 'Microsot Excel',
        technologies: 'Microsoft Excel · Data Cleaning · Data Preprocessing · Data Validation · Data Standardization · Exploratory Data Analysis (EDA) · Descriptive Statistics · Pivot Table · Excel Formulas · Market Analysis · Price Benchmarking · Data Visualization · Data Reporting',
        image: 'images/report1.png',
        imageAlt: 'Pratinjau analisis data',
        previewTitle: 'Pratinjau analisis',
        previewCaption: 'Pratinjau visual analisis data',
        highlights: [
            {
                title: 'Project Overview',
                description: 'Proyek ini berfokus pada standardisasi dan analisis 2.486 data listing properti kos di wilayah Jabodetabek menggunakan Microsoft Excel untuk memetakan persebaran penawaran, membandingkan harga sewa antarwilayah, serta mengevaluasi variasi berdasarkan kategori properti. Melalui statistik deskriptif, Pivot Table, dan visualisasi data, proyek ini menghasilkan perbandingan benchmark serta temuan terstruktur yang membantu evaluasi kondisi pasar, konsistensi data, dan perencanaan berbasis data.'
            },
            {
                title: 'Problem',
                description: [
                    'Data listing properti kos di Jabodetabek memiliki tantangan kualitas data seperti format harga yang belum seragam, missing values, duplikasi entri, serta perbedaan penulisan lokasi dan kategori properti.',
                    'Ketidakkonsistenan tersebut dapat mendistorsi perhitungan statistik, menyulitkan perbandingan antarwilayah maupun kategori, serta menghambat evaluasi dan pengambilan keputusan yang akurat.',
                    'Oleh karena itu, diperlukan proses pembersihan, standardisasi, dan analisis komparatif agar data lebih terstruktur dan menghasilkan benchmark yang andal.'
                ]
            },
            {
                title: 'Action',
                description: [
                    'Melakukan data profiling, pembersihan, validasi, dan standardisasi terhadap 2.486 catatan listing menggunakan Microsoft Excel, termasuk pemeriksaan duplikasi, penanganan missing values, penyeragaman format lokasi, serta konversi data harga menjadi format numerik.',
                    'Menggunakan Excel Formulas dan Pivot Table untuk mengelompokkan data berdasarkan wilayah dan kategori properti, serta menghitung distribusi listing dan rata-rata harga sewa.',
                    'Menerapkan analisis statistik deskriptif untuk mengevaluasi variasi dan persebaran harga sewa antarwilayah, serta mengidentifikasi outlier yang berpotensi memengaruhi hasil perbandingan.',
                    'Melakukan analisis komparatif regional dan kategorikal untuk mengidentifikasi konsentrasi penawaran, perbedaan benchmark harga, serta karakteristik kategori properti di pasar Jabodetabek.',
                    'Menyusun visualisasi data dan laporan ringkas agar temuan distribusi, benchmark, dan penyimpangan data mudah dibaca serta ditindaklanjuti.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Menghasilkan dataset bersih dan terstandardisasi berisi 2.486 listing yang konsisten, tervalidasi, dan siap digunakan untuk analisis lebih lanjut.',
                    'Mengidentifikasi Bekasi sebagai wilayah dengan jumlah listing terbanyak dan Jakarta Timur sebagai wilayah dengan jumlah listing paling sedikit berdasarkan dataset yang dianalisis.',
                    'Menghasilkan benchmark harga sewa regional dengan temuan Jakarta Selatan memiliki rata-rata harga sewa tertinggi dan Bogor memiliki rata-rata harga sewa terendah.',
                    'Mengidentifikasi Kost Campuran sebagai kategori dengan jumlah penawaran dominan sekaligus rata-rata harga sewa tertinggi berdasarkan analisis kategorikal.',
                    'Menyajikan market insights mengenai distribusi penawaran, variasi harga, dan benchmark antarwilayah maupun kategori sebagai dasar evaluasi kondisi pasar, pemantauan variasi, dan pengambilan keputusan berbasis data.'
                ]
            }
        ]
    },

    'yolov8-rock-detection': {
        title: 'Analisis Performa Proses Otomatisasi & Optimalisasi Skala Data (YOLOv8 & Python)',
        category: 'Process Automation & Data Optimization',
        technologies: 'Python · Matplotlib · Quantitative Analysis · Performance Benchmarking · Data Quality Control · Data Preprocessing · Exploratory Data Analysis (EDA) · Data Visualization · YOLOv8 · Roboflow',
        image: 'images/projek1.jpg',
        imageAlt: 'Pratinjau proyek Analisis Performa Proses Otomatisasi & Optimalisasi Skala Data (YOLOv8 & Python)',
        previewTitle: 'Pratinjau proyek',
        previewCaption: 'Pratinjau analisis performa proses otomatisasi dan optimalisasi skala data YOLOv8.',
        gallery: [
            {
                image: 'images/yolov8-training-flowchart.png',
                alt: 'Flowchart proses pengumpulan dan pemrosesan data, pelatihan, pengujian, dan evaluasi model YOLOv8',
                caption: 'Alur persiapan data, pelatihan YOLOv8, pengujian, dan evaluasi model deteksi batuan.'
            },
            {
                image: 'images/yolov8-dataset-flowchart.png',
                alt: 'Flowchart eksperimen variasi jumlah gambar dan evaluasi model YOLOv8',
                caption: 'Alur eksperimen variasi jumlah gambar, pemrosesan dataset, pelatihan, dan evaluasi model YOLOv8.'
            },
            {
                image: 'images/jumlah_datasetbatuan.png',
                alt: 'Grafik distribusi jumlah batuan untuk tiga kelas',
                caption: 'Grafik distribusi jumlah data pada kelas batu bara, marmer, dan diorit.'
            },
            {
                image: 'images/grafik hasil deteksi.png',
                alt: 'Tabel persentase hasil deteksi pada variasi jumlah dataset',
                caption: 'Persentase hasil deteksi batuan berdasarkan variasi jumlah dataset.'
            }
        ],
        highlights: [
            {
                title: 'Project Overview',
                description: 'Proyek ini mengevaluasi bagaimana variasi skala input data memengaruhi kualitas output dan kecepatan pemrosesan pada sistem klasifikasi otomatis tiga kategori batuan (Batubara, Diorit, dan Marmer). Pengujian dilakukan secara sistematis melalui enam skenario skala dataset (50 hingga 500 sampel) untuk memetakan pola performa, menemukan titik jenuh penambahan data, dan menentukan konfigurasi kerja paling efisien berbasis metrik kuantitatif.'
            },
            {
                title: 'Problem',
                description: 'Penambahan volume data dalam proses pelatihan tidak selalu menghasilkan peningkatan kualitas output secara proporsional, namun justru meningkatkan beban penyiapan data dan waktu pemrosesan. Diperlukan evaluasi terstruktur dan benchmarking antar-skenario untuk menjawab pertanyaan kunci: pada skala data berapa sistem mencapai performa terbaik tanpa pemborosan sumber daya penyiapan data?'
            },
            {
                title: 'Action',
                description: [
                    'Memetakan alur kerja terstruktur mulai dari pengumpulan, anotasi, validasi kualitas data, prapemrosesan, pengujian skenario, hingga evaluasi output di Roboflow dan Python.',
                    'Melakukan pemeriksaan konsistensi label serta penyiapan enam variasi skala dataset (50–500 sampel) untuk memastikan perbandingan antar-skenario berjalan adil dan terukur.',
                    'Menjalankan pengujian pada enam variasi skala data menggunakan indikator performa utama (Precision, Recall, F1-Score, mAP@0.5) dan indikator efisiensi operasional (kecepatan pemrosesan/FPS).',
                    'Membandingkan tren kenaikan maupun penurunan performa di setiap skenario untuk mendeteksi titik jenuh (diminishing returns) serta anomali penurunan akurasi.',
                    'Menyusun tabel perbandingan dan grafik tren performa untuk merumuskan rekomendasi konfigurasi paling optimal yang mudah dipahami pemangku kepentingan.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Mengidentifikasi skala 300 sampel sebagai konfigurasi paling optimal dengan keseimbangan akurasi dan kecepatan tinggi (mAP@0.5 97,6%, Precision 96,8%, Recall 97,0%, dan kecepatan pemrosesan sekitar 20 FPS).',
                    'Membuktikan secara kuantitatif bahwa penambahan data hingga 400–500 sampel tidak selalu meningkatkan performa dan justru menurunkan beberapa indikator akurasi, sehingga pengumpulan data di atas 300 sampel tidak efisien.',
                    'Menyediakan dokumentasi perbandingan enam skenario lengkap dengan tabel metrik, grafik tren, dan distribusi kelas sebagai dasar pengambilan keputusan berbasis data.'
                ]
            }
        ]
    },
    'hydroponic-classification': {
        title: 'Environmental Data Analysis & Predictive Modeling ',
        category: 'Operational Monitoring & Automation',
        technologies: 'Python · Random Forest · Scikit-learn · Data Preprocessing · Exploratory Data Analysis (EDA) · Predictive Modeling · Classification · Model Evaluation · Data Interpretation · Decision Support System · Desktop Application Development',
        description: 'Mengembangkan sistem pemantauan hidroponik berbasis model prediktif untuk mengklasifikasikan kondisi suhu dan pH serta mendukung tindakan operasional.',
        image: 'images/projek2.png',
        imageAlt: 'Pratinjau proyek Environmental Data Analysis & Predictive Modeling ',
        previewTitle: 'Pratinjau proyek',
        previewCaption: 'Pratinjau visual proyek Environmental Data Analysis & Predictive Modeling ',
        highlights: [
            {
                title: 'Project Overview',
                description: 'Proyek ini berfokus pada pengembangan sistem klasifikasi berbasis machine learning untuk menganalisis parameter lingkungan hidroponik, khususnya suhu, pH air, dan faktor musiman. Data diolah menggunakan Python untuk membangun model Random Forest yang dapat mengevaluasi kondisi lingkungan berdasarkan pola pada dataset. Hasil klasifikasi kemudian diintegrasikan ke dalam aplikasi desktop interaktif untuk menyajikan informasi kondisi lingkungan dan rekomendasi tindakan operasional.'
            },
            {
                title: 'Problem',
                description: 'Evaluasi kondisi lingkungan hidroponik melibatkan beberapa parameter yang saling berkaitan, seperti suhu, pH air, dan faktor musiman. Pemeriksaan parameter secara terpisah dapat menyulitkan proses identifikasi kondisi lingkungan yang sesuai dengan kebutuhan budidaya. Oleh karena itu, diperlukan pendekatan analisis data yang mampu mengolah beberapa variabel secara bersamaan, mengklasifikasikan kondisi lingkungan, serta menyajikan hasil evaluasi secara sistematis untuk mendukung pengambilan keputusan operasional.'
            },
            {
                title: 'Action',
                description: [
                    'Melakukan pengumpulan, pemeriksaan, preprocessing, dan penyiapan dataset parameter lingkungan hidroponik yang mencakup suhu, pH air, dan faktor musiman menggunakan Python.',
                    'Mengolah dan menyiapkan variabel prediktor serta target klasifikasi untuk membangun dataset yang dapat digunakan dalam proses pemodelan machine learning.',
                    'Mengembangkan dan melatih model klasifikasi menggunakan algoritma Random Forest melalui Scikit-learn untuk mengevaluasi kesesuaian kondisi lingkungan berdasarkan parameter yang tersedia.',
                    'Melakukan evaluasi hasil klasifikasi untuk menilai kemampuan model dalam mengidentifikasi kategori kondisi lingkungan.',
                    'Mengintegrasikan model ke dalam aplikasi desktop interaktif menggunakan Python untuk menampilkan hasil klasifikasi berdasarkan input parameter dan menyajikan rekomendasi tindakan operasional.'
                ]
            },
            {
                title: 'Result',
                description: [
                    'Menghasilkan model klasifikasi Random Forest untuk mengevaluasi kondisi lingkungan hidroponik berdasarkan parameter suhu, pH air, dan faktor musiman.',
                    'Mengintegrasikan model ke dalam aplikasi desktop interaktif sehingga pengguna dapat memasukkan parameter lingkungan dan memperoleh hasil klasifikasi secara otomatis.',
                    'Menyediakan informasi hasil evaluasi dan rekomendasi tindakan sebagai sistem pendukung keputusan untuk membantu proses pemantauan kondisi lingkungan budidaya.',
                    'Menghasilkan alur analisis terintegrasi mulai dari preprocessing data, pemodelan, evaluasi, hingga penyajian hasil klasifikasi dalam aplikasi.'
                ]
            }
        ]
    },
    'kostfinder': {
        title: 'KostFinder — Website Pencarian Kos',
        category: 'Full-Stack Web Development',
        technologies: 'HTML · CSS · JavaScript · Python · FastAPI · PostgreSQL',
        description: 'Membangun aplikasi web pencarian kos yang membantu pengguna menemukan pilihan berdasarkan lokasi, batas harga, dan tipe kos.',
        image: 'images/kost.png',
        imageAlt: 'Halaman utama KostFinder dengan formulir pencarian kos',
        previewTitle: 'Halaman utama KostFinder',
        previewCaption: 'Antarmuka pencarian kos dengan filter lokasi, harga maksimal, dan tipe kos.',
        githubUrl: 'https://github.com/bia385/kostfinder',
        highlights: [
            {
                title: 'Project Overview',
                description: 'KostFinder adalah aplikasi web pencarian kos yang menghubungkan antarmuka web dengan backend API dan database. Pengguna dapat mencari kos berdasarkan lokasi, harga maksimal, dan tipe kos, lalu melihat hasil serta detail pilihannya.'
            },
            {
                title: 'Fitur Utama',
                description: [
                    'Menyediakan pencarian kos berdasarkan lokasi dengan filter harga maksimal dan tipe kos.',
                    'Menampilkan hasil pencarian beserta informasi dasar dan tautan ke detail kos.',
                    'Menyediakan halaman login dan registrasi pengguna.',
                    'Menyediakan halaman detail kos untuk menampilkan informasi pilihan.'
                ]
            },
            {
                title: 'Implementasi',
                description: [
                    'Membangun antarmuka halaman web menggunakan HTML, CSS, dan JavaScript.',
                    'Menggunakan FastAPI untuk menyediakan endpoint pencarian kos, detail kos, registrasi, dan login.',
                    'Menghubungkan backend dengan PostgreSQL untuk mengambil dan menyimpan data aplikasi.',
                    'Menerapkan validasi data akun dan hashing password pada proses registrasi dan login.'
                ]
            }
        ]
    },
    
   
};

const projectId = new URLSearchParams(window.location.search).get('project');
const project = projectId && Object.prototype.hasOwnProperty.call(projects, projectId)
    ? projects[projectId]
    : null;
const content = document.querySelector('#project-detail-content');
const notFound = document.querySelector('#project-not-found');

if (!project) {
    notFound.hidden = false;
} else {
    document.title = `${project.title} | Robiatul Isnaini`;
    document.querySelector('#project-category').textContent = project.category;
    document.querySelector('#project-title').textContent = project.title;
    document.querySelector('#project-technologies').textContent = project.technologies;
    const githubLink = document.querySelector('#project-github-link');
    if (project.githubUrl) {
        githubLink.href = project.githubUrl;
        githubLink.hidden = false;
    }
    document.querySelector('#preview-title').textContent = project.previewTitle;
    document.querySelector('#preview-caption').textContent = project.previewCaption;

    const previewImage = document.querySelector('#preview-image');
    previewImage.src = project.image;
    previewImage.alt = project.imageAlt;

    const previewLink = document.querySelector('#preview-link');
    previewLink.href = project.image;

    const highlights = document.querySelector('#project-highlights');
    project.highlights.forEach((highlight) => {
        const section = document.createElement('article');
        section.className = 'project-highlight';

        const heading = document.createElement('h3');
        heading.textContent = highlight.title;

        let description;
        if (Array.isArray(highlight.description)) {
            description = document.createElement('ul');
            highlight.description.forEach((point) => {
                const item = document.createElement('li');
                item.textContent = point;
                description.append(item);
            });
        } else {
            description = document.createElement('p');
            description.textContent = highlight.description;
        }

        section.append(heading, description);
        highlights.append(section);
    });

    if (projectId === 'e-commerce-sales-analysis') {
        const pdfPath = 'documents/query_sql.pdf';
        const pdfSection = document.querySelector('#project-pdf-section');
        const pdfViewer = document.querySelector('#project-pdf-viewer');
        const pdfLink = document.querySelector('#project-pdf-link');

        pdfViewer.src = `${pdfPath}#toolbar=1&navpanes=0&zoom=page-width`;
        pdfLink.href = pdfPath;
        pdfSection.hidden = false;
    }

    if (projectId === 'analisis-pizza') {
        document.querySelector('#pizza-image-slots').hidden = false;
    }

    if (project.gallery) {
        const gallerySection = document.querySelector('#project-gallery-section');
        const gallery = document.querySelector('#project-gallery');

        project.gallery.forEach((item) => {
            const card = document.createElement('figure');
            card.className = 'experience-evidence-card';

            const button = document.createElement('button');
            button.className = 'experience-evidence-zoom';
            button.type = 'button';
            button.setAttribute('aria-label', `Perbesar gambar: ${item.alt}`);

            const image = document.createElement('img');
            image.src = item.image;
            image.alt = item.alt;
            button.append(image);

            const caption = document.createElement('figcaption');
            caption.className = 'experience-evidence-caption';
            const captionText = document.createElement('p');
            captionText.textContent = item.caption;
            caption.append(captionText);

            card.append(button, caption);
            gallery.append(card);
        });

        gallerySection.hidden = false;
    }

    content.hidden = false;
}

const evidenceDialog = document.querySelector('.experience-evidence-dialog');
const evidenceDialogImage = document.querySelector('.experience-evidence-dialog-image');
const evidenceDialogCaption = document.querySelector('.experience-evidence-dialog-caption');
const evidenceCloseButton = document.querySelector('.experience-evidence-close');

if (evidenceDialog && evidenceDialogImage && evidenceDialogCaption && evidenceCloseButton) {
    document.querySelectorAll('.experience-evidence-zoom').forEach((button) => {
        button.addEventListener('click', () => {
            const image = button.querySelector('img');
            const caption = button.closest('figure')?.querySelector('figcaption p');

            if (!image || !caption) {
                throw new Error('Gambar atau caption galeri proyek tidak ditemukan.');
            }

            evidenceDialogImage.src = image.src;
            evidenceDialogImage.alt = image.alt;
            evidenceDialogCaption.textContent = caption.textContent;
            evidenceDialog.showModal();
        });
    });

    evidenceCloseButton.addEventListener('click', () => evidenceDialog.close());
    evidenceDialog.addEventListener('click', (event) => {
        if (event.target === evidenceDialog) {
            evidenceDialog.close();
        }
    });
}
