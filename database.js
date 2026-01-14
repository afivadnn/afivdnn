const dbContent = {
    'andongbang': {
        peta_img: './img_peta/andongbang.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendungan+Andongbang/@-7.3655439,109.0532323,13857m/data=!3m1!1e3!4m10!1m2!2m1!1sBendung+andongbang!3m6!1s0x2e6561ad6cdca897:0x5330cc89db459b22!8m2!3d-7.3655439!4d109.12945!15sChJCZW5kdW5nIGFuZG9uZ2JhbmeSARNoaXN0b3JpY2FsX2xhbmRtYXJr4AEA!16s%2Fg%2F11sx0d_9nt?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Andongbang', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Pelus (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.204 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Tajum', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIandongbang.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Andongbang</td>
                        <td>1.204</td>
                        <td>0,686</td>
                        <td>14.819</td>
                        <td>2</td>
                        <td>6</td>
                        <td>36</td>
                        <td>-</td>
                        <td>-</td>
                        <td>100</td>
                        <td>142</td>
                        <td>10</td>
                    </tr>
                    <tr>
                        <td>SS Andongbang</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.543</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Junjungan</td>
                        <td>-</td>
                        <td>-</td>
                        <td>5.689</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Karangtengah</td>
                        <td>-</td>
                        <td>-</td>
                        <td>3.048</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Karangmancung</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.818</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Banjarsari</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.050</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Cikidang</td>
                        <td>-</td>
                        <td>-</td>
                        <td>680</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'arca': {
        peta_img: './img_peta/arca.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Arca/@-7.4131,109.26517,389m/data=!3m1!1e3!4m5!3m4!1s0x2e655ec6d2d315db:0x80c56186b7ad34bb!8m2!3d-7.4127335!4d109.2653176?shorturl=1',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Kedunglimus Arca', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Pelus (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.215 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Tajum', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIarca.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (Ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi Sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Kedunglimus Arca</td>
                        <td>1.215</td>
                        <td>12.858</td>
                        <td>4.834</td>
                        <td>1</td>
                        <td>2</td>
                        <td>40</td>
                        <td>-</td>
                        <td>12</td>
                        <td>47</td>
                        <td>101</td>
                        <td>11</td>
                    </tr>
                    <tr>
                        <td>Induk Kanan</td>
                        <td>-</td>
                        <td>7.424</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Kiri</td>
                        <td>-</td>
                        <td>5.434</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Balaikambang</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.434</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Kaliakum (ACR)</td>
                        <td>-</td>
                        <td>-</td>
                        <td>3.400</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'banjaran': {
        peta_img: './img_peta/banjaran.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Banjaran+1/@-7.4101467,109.2245834,17z/data=!3m1!4b1!4m6!3m5!1s0x2e655f2928496153:0x5ac68f742a84233a!8m2!3d-7.4101467!4d109.2271583!16s%2Fg%2F11f5h31ckz?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Banjaran', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Banjaran, Logawa, Kranji (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.406 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Tajum', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIbanjaran.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Banjaran</td>
                        <td>1.406</td>
                        <td>15.118</td>
                        <td>25.052</td>
                        <td>7</td>
                        <td>5</td>
                        <td>62</td>
                        <td>-</td>
                        <td>-</td>
                        <td>97</td>
                        <td>164</td>
                        <td>29</td>
                    </tr>
                    <tr>
                        <td>Induk Logawa</td>
                        <td>-</td>
                        <td>8.478</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Banjaran 1</td>
                        <td>-</td>
                        <td>1.718</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Banjaran 2</td>
                        <td>-</td>
                        <td>4.922</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Kedunglemah</td>
                        <td>-</td>
                        <td>-</td>
                        <td>3.600</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Sidemung</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.941</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Sidabowa</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.430</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Kedungrandu</td>
                        <td>-</td>
                        <td>-</td>
                        <td>5.313</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Menyawak</td>
                        <td>-</td>
                        <td>-</td>
                        <td>3.050</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS kaliterus</td>
                        <td>-</td>
                        <td>-</td>
                        <td>9.718</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'bodag': {
        peta_img: './img_peta/bodag.jpg', 
        maps_url:'',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Bodag', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Jompo (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '57 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Purbalingga, Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Tengah', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIbodag.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Bodag</td>
                        <td>57</td>
                        <td>1.212</td>
                        <td>-</td>
                        <td>1</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1</td>
                        <td>1</td>
                    </tr>
                    <tr>
                        <td>Induk Bodag 1</td>
                        <td>-</td>
                        <td>909</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Bodag 2</td>
                        <td>-</td>
                        <td>303</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'buniayu': {
        peta_img: './img_peta/buniayu.jpg', 
        maps_url:'',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Buniayu', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Ijo (DAS Ijo)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '220 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Kebumen, Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hilir', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIbuniayu.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Buniayu</td>
                        <td>220</td>
                        <td>5.846</td>
                        <td>-</td>
                        <td>1</td>
                        <td>4</td>
                        <td>1</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2</td>
                        <td>7</td>
                        <td>3</td>
                    </tr>
                    <tr>
                        <td>Induk Kiri</td>
                        <td>140</td>
                        <td>1.231</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Kanan</td>
                        <td>80</td>
                        <td>4.615</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'cijalu': {
        peta_img: './img_peta/cijalu.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Cijalu/@-7.2910339,108.7564647,17z/data=!3m1!4b1!4m6!3m5!1s0x2e6f79fab5f972c1:0xa99c24a493578a56!8m2!3d-7.2910339!4d108.7590396!16s%2Fg%2F11jk4vxzbn?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Cijalu', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Cijalu, Cilopadang (DAS Citanduy)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.368 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Cilacap', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Citanduy', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIcijalu.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Cijalu</td>
                        <td>1.368</td>
                        <td>5.134</td>
                        <td>22.082</td>
                        <td>1</td>
                        <td>7</td>
                        <td>2</td>
                        <td>32</td>
                        <td>13</td>
                        <td>187</td>
                        <td>241</td>
                        <td>16</td>
                    </tr>
                    <tr>
                        <td>Induk Kiri</td>
                        <td>596,7</td>
                        <td>1.325</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Kanan</td>
                        <td>771,4</td>
                        <td>3.809</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Cijalu kanan</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Cibeunying</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.177</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Cigaru</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.056</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Cikanday</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.514</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Pahonjean</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.063</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Rawalo</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.579</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Balikambang</td>
                        <td>-</td>
                        <td>-</td>
                        <td>4.000</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>Induk Kiri</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Jenang</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.118</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Sindangsari</td>
                        <td>-</td>
                        <td>-</td>
                        <td>800</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Mulyadadi</td>
                        <td>-</td>
                        <td>-</td>
                        <td>600</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Bojongsari</td>
                        <td>-</td>
                        <td>-</td>
                        <td>5.175</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS Cimanyu</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.000</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'cilemeuh': {
        peta_img: './img_peta/cilemeuh.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendungan+Cileumeuh/@-7.3877505,108.6518516,11z/data=!4m10!1m2!2m1!1sbendungan+di+dekat+Cileumeuh,+Rejodadi,+Kabupaten+Cilacap,+Jawa+Tengah!3m6!1s0x2e6f7f5c6aee0a51:0xc995f72e23d8c339!8m2!3d-7.3086958!4d108.8000593!15sCkZiZW5kdW5nYW4gZGkgZGVrYXQgQ2lsZXVtZXVoLCBSZWpvZGFkaSwgS2FidXBhdGVuIENpbGFjYXAsIEphd2EgVGVuZ2FokgEXZHJpbmtpbmdfd2F0ZXJfZm91bnRhaW7gAQA!16s%2Fg%2F11cn6mx409?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Cilemeuh', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Cilemeuh (DAS Cilemeuh)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.368 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Cilacap', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Citanduy', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIcilemeuh.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Cilemeuh</td><td>1.390</td><td>3.662</td><td>14.971</td><td>1</td><td>1</td><td>1</td><td>24</td><td>17</td><td>117</td><td>160</td><td>11</td></tr>
                    <tr><td>Induk kiri</td><td>1.296,65</td><td>3.080</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>Induk Kanan</td><td>93,05</td><td>0,582</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Karangtengah</td><td>-</td><td>-</td><td>4.930</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Bojongmeros</td><td>-</td><td>-</td><td>7.031</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Sumbersari</td><td>-</td><td>-</td><td>3.010</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'dwicupaksari': {
        peta_img: './img_peta/dwicupaksari.jpg', 
        maps_url:'',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Kedunglimus Dwicupaksari', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Jompo (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '100 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Purbalingga, Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Tengah', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIdwicupak.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        data_tanam: [],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Dwicupaksari</td><td>100</td><td>1.316</td><td>-</td><td>1</td><td>1</td><td>-</td><td>-</td><td>-</td><td>-</td><td>1</td><td>1</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'pribadi': {
        peta_img: './img_peta/pribadi.jpg', 
        maps_url:'',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Pribadi', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Jompo (DAS Jompo)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '102 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Purbalingga, Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Tengah', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIpribadi.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Pribadi</td><td>102</td><td>1.967</td><td>-</td><td>1</td><td>1</td><td>-</td><td>-</td><td>-</td><td>1</td><td>-</td><td>1</td></tr>
                    <tr><td>Induk Kanan</td><td>-</td><td>665</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>Induk Kiri</td><td>-</td><td>1.302</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'kalisapi': {
        peta_img: './img_peta/kalisapi.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Kali+Sapi/@-7.4905903,109.4797176,17z/data=!3m1!4b1!4m6!3m5!1s0x2e65537cdc82bba3:0x7d21be08d408ec0b!8m2!3d-7.4905903!4d109.4845885!16s%2Fg%2F11jvygxqh5?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Kalisapi', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Kalisapi (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.119 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banjarnegara, Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hulu', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIkalisapi.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Kalisapi</td><td>1.119</td><td>15.745</td><td>9.983</td><td>1</td><td>2</td><td>36</td><td>-</td><td>-</td><td>120</td><td>158</td><td>16</td></tr>
                    <tr><td>SS Karangsalam</td><td>-</td><td>-</td><td>1.118</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Mengangkang</td><td>-</td><td>-</td><td>6.565</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Plana</td><td>-</td><td>-</td><td>2.300</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'krenceng': {
        peta_img: './img_peta/krenceng.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendungan+krenceng/@-7.4169951,109.4671146,17z/data=!3m1!4b1!4m6!3m5!1s0x2e6557d0dcdf4e01:0x707ea92ee6295f22!8m2!3d-7.4169951!4d109.4696895!16s%2Fg%2F11lsmklvv6?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Krenceng', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Pekacangan (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '1.375 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Purbalingga', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Tengah', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIkrenceng.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Krenceng</td><td>1.375</td><td>6.400</td><td>17.170</td><td>1</td><td>4</td><td>52</td><td>-</td><td>-</td><td>12</td><td>68</td><td>15</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'kebasen': {
        peta_img: './img_peta/kebasen.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Gerak+Serayu/@-7.5256797,109.2012232,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgIDcz--jkgE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAG0ilSzO_GQUtmF14XubfJZxAIrO_3Wl2UMIAU2e-WIPGkAh6e5pSUtayRrhPCRKJpcez4XN2pkChH6ry2foZbFHyOGegdThj7OHQOIAqZjfUbqX1tn5-mi9-k4RJjT0PG0GAtbjzr7iXQ%3Dw114-h86-k-no!7i3264!8i2448!4m7!3m6!1s0x2e655d4c7f4302ab:0x7b9b4e64ccf8bdeb!8m2!3d-7.5256797!4d109.2012232!10e5!16s%2Fg%2F11b_2mj5tz?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Kebasen', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Serayu (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '651 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banyumas, Cilacap', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hilir', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIkebasen.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Kebasen</td><td>651</td><td>6.358</td><td>-</td><td>1</td><td>-</td><td>10</td><td>-</td><td>-</td><td>37</td><td>47</td><td>8</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'piasa': {
        peta_img: './img_peta/piasa.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Piasa/@-7.5129364,109.3597555,17z/data=!3m1!4b1!4m6!3m5!1s0x2e655bac13e3018d:0x709fbe73be22606c!8m2!3d-7.5129364!4d109.3623304!16s%2Fg%2F11q4c56z0q?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Piasa', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Piasa (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '439 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banjarnegara, Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hulu', col3: '', col4: '', col5: '' }
        ],
        skema_img: './img_skemaBangunan/SJIpiasa.jpg',
        skema_data: [
            { col1: 'Jenis Skema', col2: 'Jaringan Teknis', col3: '', col4: '', col5: '' },
            { col1: 'Tahun Pembuatan', col2: '2020', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi Sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Piasa</td><td>439</td><td>-</td><td>8.216</td><td>1</td><td>1</td><td>29</td><td>-</td><td>-</td><td>5</td><td>35</td><td>3</td></tr>
                    <tr><td>Kanan</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Kedungtekek</td><td>-</td><td>-</td><td>3.709</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Kedungglagah</td><td>-</td><td>-</td><td>1.707</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>Kiri</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS Kedungrau</td><td>-</td><td>-</td><td>2.800</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'tr_serayu': {
        peta_img: './img_peta/serayu.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Gerak+Serayu/@-7.5256797,109.1986483,17z/data=!3m1!4b1!4m6!3m5!1s0x2e655d4c7f4302ab:0x7b9b4e64ccf8bdeb!8m2!3d-7.5256797!4d109.2012232!16s%2Fg%2F11b_2mj5tz?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Serayu', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Serayu (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '20.795 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banyumas, Cilacap, Kebumen', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hilir', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <h3 class="table-section-title">1. D.I. Serayu & SI. Cilacap</h3>
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>Serayu</td><td>20.795</td><td>96.302</td><td>117.938</td><td>1</td><td>11</td><td>21</td><td>201</td><td>-</td><td>11</td><td>233</td><td>175</td></tr>
                    <tr><td>SI.Cilacap</td><td>-</td><td>29.531</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Tinggarjambe</td><td>-</td><td>-</td><td>1.668</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kesugihan</td><td>-</td><td>-</td><td>6.645</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Mertelu</td><td>-</td><td>-</td><td>2.750</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Wujil</td><td>-</td><td>-</td><td>1.180</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kalisabuk</td><td>-</td><td>-</td><td>4.740</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Mertasinga</td><td>-</td><td>-</td><td>1.000</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>

            <h3 class="table-section-title">2. Sistem Irigasi Sumpiuh</h3>
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>SI.Sumpiuh</td><td>-</td><td>25.800</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Paberasan</td><td>-</td><td>-</td><td>3.467</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Karangjati</td><td>-</td><td>-</td><td>1.970</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Buntu</td><td>-</td><td>-</td><td>455</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Sibakung</td><td>-</td><td>-</td><td>4.053</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kebagoran</td><td>-</td><td>-</td><td>386</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Grujugan</td><td>-</td><td>-</td><td>500</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Nusamangir</td><td>-</td><td>-</td><td>2.000</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Sumpiuh</td><td>-</td><td>-</td><td>2.000</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Selandaka</td><td>-</td><td>-</td><td>2.000</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Karangpetir</td><td>-</td><td>-</td><td>2.000</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Gebangsari</td><td>-</td><td>-</td><td>924</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Purwodadi</td><td>-</td><td>-</td><td>8.631</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>

            <h3 class="table-section-title">3. Sistem Irigasi Maos</h3>
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>SI.Maos</td><td>-</td><td>-</td><td>9.203</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kemojing</td><td>-</td><td>-</td><td>2.415</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.MaosKidul</td><td>-</td><td>-</td><td>806</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Karang Rena</td><td>-</td><td>-</td><td>732</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kalikudi</td><td>-</td><td>-</td><td>5.602</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Adipala</td><td>-</td><td>-</td><td>1.937</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.penggalang</td><td>-</td><td>-</td><td>2.798</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>

            <h3 class="table-section-title">4. Sistem Irigasi Binangun</h3>
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>SI.Binangun</td><td>-</td><td>13.468</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Sibalung</td><td>-</td><td>-</td><td>2.631</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Nusawungu</td><td>-</td><td>-</td><td>5.722</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Karangmanggu</td><td>-</td><td>-</td><td>7.153</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Mertasari</td><td>-</td><td>-</td><td>142</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Banjarreja</td><td>-</td><td>-</td><td>11.155</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Gunungpantek</td><td>-</td><td>-</td><td>5.439</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Alangamba</td><td>-</td><td>-</td><td>1.266</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Jepara</td><td>-</td><td>-</td><td>6.924</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kepudang</td><td>-</td><td>-</td><td>657</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Sedayu</td><td>-</td><td>-</td><td>1.000</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Widarapayung</td><td>-</td><td>-</td><td>2.830</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Karangtawang</td><td>-</td><td>-</td><td>273</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Nusalangse</td><td>-</td><td>-</td><td>1.888</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Banjarsari</td><td>-</td><td>-</td><td>3.612</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>

            <h3 class="table-section-title">5. Sistem Irigasi Doplang</h3>
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th><th rowspan="2">Luas Areal (ha)</th><th colspan="2">Panjang Saluran (m)</th><th rowspan="2">Bendung / Pompa</th><th colspan="6">Bangunan</th><th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr><th>Induk</th><th>Sekunder</th><th>Bagi</th><th>Bagi sadap</th><th>Sadap</th><th>Corongan</th><th>Pelengkap</th><th>Jumlah</th></tr>
                </thead>
                <tbody>
                    <tr><td>SI.Doplang</td><td>-</td><td>11.165</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Nusajati</td><td>-</td><td>-</td><td>3.108</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Paketingan</td><td>-</td><td>-</td><td>200</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Ketanggungan</td><td>-</td><td>-</td><td>999</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Mernek</td><td>-</td><td>-</td><td>1.846</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'tr_tajum': {
        peta_img: './img_peta/tajum.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendungan+Tajum/@-7.4463586,109.0737194,17z/data=!3m1!4b1!4m6!3m5!1s0x2e65640994462437:0x6077b38636cce9e1!8m2!3d-7.4463586!4d109.0762943!16s%2Fg%2F11c1nc5gmx?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Tajum', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Tajum (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '3.200 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banyumas', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Tajum', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Tajum</td><td>3.200</td><td>25.490</td><td>17.560</td><td>1</td><td>-</td><td>4</td><td>26</td><td>-</td><td>16</td><td>48</td><td>37</td></tr>
                    <tr><td>SI.Tajum</td><td>-</td><td>25.490</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Wangon</td><td>-</td><td>-</td><td>1.629</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Jatilawang</td><td>-</td><td>-</td><td>4.877</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Keseran</td><td>-</td><td>-</td><td>1.781</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Tinggarwangi</td><td>-</td><td>-</td><td>4.065</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Rawalo</td><td>-</td><td>-</td><td>3.200</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'tr_singomerto': {
        peta_img: './img_peta/singomerto.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Singomerto/@-7.388398,109.7376711,17z/data=!3m1!4b1!4m6!3m5!1s0x2e7aa8914ea2c40d:0x6ee5dd5af83169ec!8m2!3d-7.388398!4d109.742542!16s%2Fg%2F11f33d_dqf?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Singomerto', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Serayu, Blimbing, Awen (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '5.863 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banjarnegara', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hulu', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Singomerto</td>
                        <td>5.863</td>
                        <td>41.755</td>
                        <td>12.653</td>
                        <td>6</td>
                        <td>1</td>
                        <td>3</td>
                        <td>191</td>
                        <td>-</td>
                        <td>16</td>
                        <td>210</td>
                        <td>49</td>
                    </tr>
                    <tr>
                        <td>SI. Singomerto</td>
                        <td>-</td>
                        <td>3.769</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>S.Kota</td>
                        <td>-</td>
                        <td>2.903</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SI. Siwuluh</td>
                        <td>-</td>
                        <td>21.164</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Semampir</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.962</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Gemuruh</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.641</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Winong</td>
                        <td>-</td>
                        <td>-</td>
                        <td>453</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Binorong</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.100</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Parakan</td>
                        <td>-</td>
                        <td>-</td>
                        <td>1.061</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SI.Belimbing</td>
                        <td>-</td>
                        <td>3.755</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SI.Pucang</td>
                        <td>-</td>
                        <td>10.164</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Blambangan</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.047</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS.Bawang</td>
                        <td>-</td>
                        <td>-</td>
                        <td>2.161</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                    <tr>
                        <td>SS. Palet</td>
                        <td>-</td>
                        <td>-</td>
                        <td>228</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'tr_banjarcahyana': {
        peta_img: './img_peta/banjarcahyana.jpg', 
        maps_url:'https://www.google.com/maps/place/Bendung+Banjarcahyana/@-7.3895369,109.6812719,17z/data=!3m1!4b1!4m6!3m5!1s0x2e7aa984dfc6ad65:0x350f8a5f08d9b8fc!8m2!3d-7.3895369!4d109.6838468!16s%2Fg%2F11bzpb9r0t?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D',
        peta_data: [
            { col1: 'Nama Daerah Irigasi', col2: 'Banjarcahyana', col3: '', col4: '', col5: '' },
            { col1: 'Nama Sungai', col2: 'Serayu, Ongok (DAS Serayu)', col3: '', col4: '', col5: '' },
            { col1: 'Luas Areal', col2: '5.001 Ha', col3: '', col4: '', col5: '' },
            { col1: 'Lokasi', col2: 'Banjarnegara, Purbalingga', col3: '', col4: '', col5: '' },
            { col1: 'Koorpokla', col2: 'Serayu Hulu', col3: '', col4: '', col5: '' }
        ],
        sistem_irigasi_html: `
            <table class="tech-table">
                <thead>
                    <tr>
                        <th rowspan="2">Daerah Irigasi</th>
                        <th rowspan="2">Luas Areal (ha)</th>
                        <th colspan="2">Panjang Saluran (m)</th>
                        <th rowspan="2">Bendung / Pompa</th>
                        <th colspan="6">Bangunan</th>
                        <th rowspan="2">Tenaga OP</th>
                    </tr>
                    <tr>
                        <th>Induk</th>
                        <th>Sekunder</th>
                        <th>Bagi</th>
                        <th>Bagi sadap</th>
                        <th>Sadap</th>
                        <th>Corongan</th>
                        <th>Pelengkap</th>
                        <th>Jumlah</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Banjarcahyana</td><td>5.001</td><td>32.472</td><td>35.000</td><td>2</td><td>-</td><td>2</td><td>86</td><td>-</td><td>339</td><td>427</td><td>38</td></tr>
                    <tr><td>SS.Lengkong</td><td>-</td><td>-</td><td>1.305</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Badamita</td><td>-</td><td>-</td><td>307</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kincang</td><td>-</td><td>-</td><td>624</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kebutuh</td><td>-</td><td>-</td><td>2.014</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kebutuh Kiri</td><td>-</td><td>-</td><td>1.350</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Majasari</td><td>-</td><td>-</td><td>1.057</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Tidu</td><td>-</td><td>-</td><td>450</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Kemangkon</td><td>-</td><td>-</td><td>1.095</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Majatengah</td><td>-</td><td>-</td><td>1.567</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Senon</td><td>-</td><td>-</td><td>6.444</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Onggok Atas</td><td>-</td><td>-</td><td>4.533</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                    <tr><td>SS.Onggok Bawah</td><td>-</td><td>-</td><td>1.938</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td></tr>
                </tbody>
            </table>
        `,
        data_tanam: []
    },
    'default': {
        peta_img: null,
        peta_data: [],
        data_tanam: []
    }
};