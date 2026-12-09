// ============================================================================
// SVFIT GYM — Redesigned Homepage Interactive Script
// Complete 3-language (VI / JA / EN) localization + real svfitshop.com catalog
// ============================================================================

const JPY_TO_VND = 170; // Reference rate for Vietnam store preview

const FLAVORS = {
  melon: { vi: 'Dưa lưới', ja: 'メロン', en: 'Melon' },
  milktea: { vi: 'Trà sữa', ja: '黒糖ミルクティー', en: 'Milk Tea' },
  yogurt: { vi: 'Sữa chua', ja: 'ヨーグルト', en: 'Yogurt' },
  chocolate: { vi: 'Socola', ja: 'チョコレート', en: 'Chocolate' },
  lemon: { vi: 'Chanh', ja: 'レモン', en: 'Lemon' }
};

const I18N = {
  vi: {
    page_title: 'SVFIT GYM — Thực Phẩm Bổ Sung Chuẩn Nhật Bản | Trang Chủ Cải Tiến',
    flag: '🇻🇳',
    code: 'VI',
    ann_authentic: '100% Chính Hãng Made in Japan',
    ann_hotline: 'Tư vấn miễn phí:',
    ann_coupon: 'Nhập mã <strong>SVFIT</strong> giảm ngay 10% toàn bộ đơn hàng',
    nav_home: 'Trang chủ',
    nav_goals: 'Mục tiêu',
    nav_whey: 'Whey Protein',
    nav_mass: 'Sữa Tăng Cân',
    nav_deals: 'Khuyến mãi',
    nav_story: 'Câu chuyện',
    nav_blog: 'Kiến thức',
    mobile_nav_search: 'Tìm kiếm',
    mobile_nav_cart: 'Giỏ hàng',
    search_placeholder: 'Tìm Whey, Mass, Combo...',
    lang_label: 'Ngôn ngữ',
    store_region_label: 'Khu vực giao hàng',
    store_jp: 'Nhật Bản (¥)',
    store_vn: 'Việt Nam (₫)',
    hero_eyebrow: 'SPECIAL OFFER · SẢN XUẤT TẠI NHẬT BẢN',
    hero_title: 'GIẢM <span class="text-accent">10%</span><br />TẤT CẢ SẢN PHẨM<br /><span class="hero-title-sub">V1 NUTRITION</span>',
    hero_desc: 'Dòng Whey Protein Grass-Fed & Mass Gainer đạt chứng nhận vệ sinh ATTP Nhật Bản — ít lactose, dễ hấp thu, vị ngon chuẩn gu người Việt.',
    hero_coupon_label: 'NHẬP MÃ GIẢM 10%',
    hero_copy: 'SAO CHÉP',
    hero_copied: 'ĐÃ SAO CHÉP!',
    hero_cta_primary: 'MUA NGAY',
    hero_cta_secondary: 'CHỌN THEO MỤC TIÊU',
    hero_proof: '<strong>4.9/5</strong> từ 1,240+ gymer tại Nhật Bản & Việt Nam',
    hero_spec_1: 'Giảm Lactose<br />Êm bụng dễ tiêu',
    hero_spec_2: 'Chứng nhận ATTP Nhật Bản',
    trust_1_t: '100% Chính Hãng Nhật',
    trust_1_d: 'Sản xuất & kiểm định nghiêm ngặt tại Nhật Bản',
    trust_2_t: 'Giao Nhanh 24–48h',
    trust_2_jp: 'Ship toàn Nhật Bản, hỗ trợ COD nhận hàng trả tiền',
    trust_2_vn: 'Giao nhanh toàn quốc Việt Nam · Thanh toán COD / Chuyển khoản',
    trust_3_t: 'Tư Vấn Dinh Dưỡng 1:1',
    trust_3_d: 'Đội ngũ HLV SVFIT lên lịch ăn & tập miễn phí',
    trust_4_t: 'Hậu Mãi Minh Bạch',
    trust_4_d: 'Đổi trả trong 7 ngày nếu lỗi nhà sản xuất',
    goals_kicker: 'CHỌN NHANH THEO NHU CẦU',
    goals_title: 'Mục tiêu tập luyện của bạn là gì?',
    view_all_cat: 'Xem tất cả danh mục →',
    goal_1_tag: 'TĂNG CƠ NẠC',
    goal_1_d: 'Grass-Fed & Pure Whey giảm 99% lactose',
    goal_2_tag: 'TĂNG CÂN NHANH',
    goal_2_t: 'Sữa Tăng Cân',
    goal_2_d: 'V1 Mass Gainer 3kg giàu calo sạch cho người gầy',
    goal_3_tag: 'TIẾT KIỆM TỚI 15%',
    goal_3_t: 'Combo Tiết Kiệm',
    goal_3_d: 'Trọn bộ tăng cân, tăng cơ & phục hồi chuẩn HLV',
    goal_4_tag: 'PHỤC HỒI & PHỤ KIỆN',
    goal_4_d: 'Omega-3, D3K2, ZMA & bình lắc tập gym tiện lợi',
    explore: 'Khám phá',
    deals_kicker: 'ƯU ĐÃI NỔI BẬT',
    deals_title: 'Sản phẩm đang khuyến mãi & Bán chạy',
    view_all_products: 'Xem tất cả sản phẩm →',
    whey_kicker: 'TĂNG CƠ · PHỤC HỒI',
    whey_title: 'Whey Protein chuẩn Nhật Bản',
    view_all_whey: 'Xem tất cả Whey Protein →',
    pillars_kicker: 'VÌ SAO CHỌN V1 NUTRITION?',
    pillars_title: 'Tiêu chuẩn chất lượng khác biệt từ Nhật Bản',
    pillar_1_t: '100% Whey Grass-Fed tinh khiết',
    pillar_1_d: 'Nguồn sữa từ bò ăn cỏ tự nhiên tại New Zealand, không hormone tăng trưởng, đóng gói theo quy chuẩn nhà máy Nhật Bản.',
    pillar_1_link: 'Xem V1 Grass-Fed 3kg →',
    pillar_2_t: 'Hấp thu nhanh, tối ưu sau tập',
    pillar_2_d: 'Giảm tới 99% lactose giúp êm bụng, không nổi mụn, bổ sung chuỗi axit amin thiết yếu cho phục hồi và phát triển cơ bắp.',
    pillar_2_link: 'Xem V1 Pure Whey 1kg →',
    pillar_3_t: 'Uống ngon – Dễ duy trì mỗi ngày',
    pillar_3_d: 'Hương vị Dưa lưới Nhật, Sữa chua thanh mát và Trà sữa đường đen thơm béo, tan mịn chỉ sau vài giây lắc.',
    pillar_3_link: 'Xem Combo Tiết Kiệm →',
    mass_kicker: 'TĂNG CÂN AN TOÀN · CHO NGƯỜI GẦY',
    mass_title: 'Sữa Tăng Cân – V1 Mass Gainer',
    oos_toggle: 'Hiện SP tạm hết hàng (3)',
    view_all: 'Xem tất cả →',
    founders_kicker: 'CÂU CHUYỆN NHÀ SÁNG LẬP · BỘ ĐÔI IFBB PRO',
    founders_title: 'IFBB Pro Lương Hồng Sơn & IFBB Pro Phong 500',
    founders_read_more: 'Kênh YouTube SVFIT - TEAM →',
    founders_intro: 'Khởi nguồn từ hai người bạn thân đam mê thể hình tại Osaka, cả hai nhà sáng lập SVFIT 株式会社 đều đã chinh phục tấm thẻ IFBB Pro danh giá — mở phòng gym đầu tiên của người Việt tại Nhật (2019) và kiến tạo V1 Nutrition chuẩn Made in Japan.',
    milestones_title: 'Khoảnh khắc & Vlog mới nhất (Taiwan Pro · IFBB Pro)',
    milestones_sub: '2014 – 2026 · Hành trình chinh phục đấu trường quốc tế của bộ đôi SVFIT',
    watch_vlog: 'Xem Vlog',
    reviews_kicker: 'CỘNG ĐỒNG SVFIT',
    reviews_title: 'Khách hàng nói gì về SVFIT?',
    reviews_count: '(1,240+ đánh giá xác thực)',
    verified_buyer: '✓ Đã mua hàng',
    blog_kicker: 'KIẾN THỨC TẬP LUYỆN & DINH DƯỠNG',
    blog_title: 'Chia sẻ từ SVFIT Shop',
    view_all_blog: 'Xem tất cả bài viết →',
    news_kicker: 'ƯU ĐÃI ĐỘC QUYỀN',
    news_title: 'Đăng ký nhận mã giảm 10% & lịch Flash Sale',
    news_desc: 'Nhận hướng dẫn dinh dưỡng chuẩn Nhật và thông báo ưu đãi mới nhất từ đội ngũ SVFIT GYM.',
    news_placeholder: 'Nhập email của bạn...',
    news_btn: 'Đăng ký ngay',
    footer_desc: 'Hệ thống cung cấp thực phẩm bổ sung thể hình V1 Nutrition chính hãng sản xuất tại Nhật Bản. Đồng hành cùng cộng đồng gymer Việt tại Nhật Bản & Việt Nam.',
    footer_col_info: 'Thông tin',
    footer_about: 'Giới thiệu SVFIT',
    footer_guide: 'Hướng dẫn mua hàng',
    footer_terms: 'Điều khoản sử dụng',
    footer_contact_link: 'Liên hệ hỗ trợ',
    footer_col_shop: 'Mua sắm',
    footer_all_products: 'Tất cả sản phẩm',
    footer_account: 'Tài khoản của tôi',
    footer_col_contact: 'Liên hệ SVFIT 株式会社',
    footer_note: 'UI/UX Redesign Concept — Tham khảo Gymshark, Myprotein, iHerb & Coolmate',
    modal_kicker: 'CHỌN KHU VỰC NHẬN HÀNG',
    modal_title: 'Bạn muốn giao hàng tại đâu?',
    modal_desc: 'Hệ thống sẽ tự động hiển thị đơn vị tiền tệ và phương thức vận chuyển phù hợp.',
    modal_jp_title: 'NHẬT BẢN (JPY ¥)',
    modal_jp_desc: 'Giao nhanh 24–48h · Hỗ trợ COD toàn quốc',
    modal_recommended: 'GỢI Ý',
    modal_vn_title: 'VIỆT NAM (VND ₫)',
    modal_vn_desc: 'Chính hãng nội địa Nhật · Giao toàn quốc',
    cart_title: 'Giỏ hàng của bạn',
    cart_coupon_placeholder: 'Nhập mã giảm giá (VD: SVFIT)',
    cart_apply: 'Áp dụng',
    cart_subtotal: 'Tạm tính',
    cart_discount: 'Mã giảm giá (SVFIT -10%)',
    cart_total: 'Tổng cộng',
    cart_checkout: 'TIẾN HÀNH THANH TOÁN',
    cart_empty: 'Giỏ hàng của bạn đang trống.<br/>Thêm sản phẩm V1 Nutrition để nhận ưu đãi 10% với mã <strong>SVFIT</strong>!',
    add_to_cart: 'Thêm vào giỏ',
    out_of_stock: 'Tạm hết hàng',
    flavor_prefix: 'Hương vị:',
    search_empty: 'Không tìm thấy sản phẩm cho',
    toast_lang: 'Đã chuyển sang Tiếng Việt',
    toast_store_jp: 'Đã chuyển sang Store Nhật Bản (JPY ¥)',
    toast_store_vn: 'Đã chuyển sang Store Việt Nam (VND ₫)',
    toast_wish_add: 'Đã thêm vào danh sách yêu thích ♥',
    toast_wish_remove: 'Đã bỏ khỏi danh sách yêu thích',
    toast_cart_added: 'Đã thêm vào giỏ hàng',
    toast_coupon_ok: 'Áp dụng mã SVFIT thành công — Giảm 10%!',
    toast_coupon_err: 'Mã chưa hợp lệ. Hãy thử nhập mã: SVFIT',
    toast_newsletter: 'Đăng ký thành công! Mã giảm 10% (SVFIT) đã gửi tới'
  },
  ja: {
    page_title: 'SVFIT GYM — 日本品質フィットネスプロテイン | 公式ショップ',
    flag: '🇯🇵',
    code: 'JP',
    ann_authentic: '100% 正規品・安心の日本製造',
    ann_hotline: '無料栄養相談:',
    ann_coupon: 'クーポンコード <strong>SVFIT</strong> 入力で全品10%OFF',
    nav_home: 'ホーム',
    nav_goals: '目的別',
    nav_whey: 'ホエイプロテイン',
    nav_mass: 'ウェイトゲイナー',
    nav_deals: 'セール',
    nav_story: 'ストーリー',
    nav_blog: 'コラム',
    mobile_nav_search: '検索',
    mobile_nav_cart: 'カート',
    search_placeholder: 'ホエイ、マス、セットを検索...',
    lang_label: '言語',
    store_region_label: '配送エリア',
    store_jp: '日本 (¥)',
    store_vn: 'ベトナム (₫)',
    hero_eyebrow: 'SPECIAL OFFER · MADE IN JAPAN',
    hero_title: '全品 <span class="text-accent">10% OFF</span><br />日本品質プロテイン<br /><span class="hero-title-sub">V1 NUTRITION</span>',
    hero_desc: '日本食品衛生検査認証取得のグラスフェッドホエイ＆マスゲイナー。乳糖99%カットでお腹に優しく、毎日続けやすい美味しさ。',
    hero_coupon_label: '10%OFF クーポンコード',
    hero_copy: 'コピー',
    hero_copied: 'コピー完了!',
    hero_cta_primary: '今すぐ購入',
    hero_cta_secondary: '目的から選ぶ',
    hero_proof: '日本・ベトナムのトレーニー1,240名以上から <strong>4.9/5</strong> の高評価',
    hero_spec_1: '乳糖99%カット<br />お腹に優しい',
    hero_spec_2: '日本食品衛生認証取得',
    trust_1_t: '100% 国内製造・正規品',
    trust_1_d: '日本の厳格な品質基準で製造・検査済み',
    trust_2_t: '最短24〜48時間お届け',
    trust_2_jp: '日本全国配送・代金引換（COD）対応',
    trust_2_vn: 'ベトナム全国スピード配送・COD対応',
    trust_3_t: '専属トレーナー無料相談',
    trust_3_d: 'SVFITコーチが食事・トレーニングを個別サポート',
    trust_4_t: '7日間安心返品保証',
    trust_4_d: '万が一の不良品も迅速に交換・返金対応',
    goals_kicker: '目的別カテゴリー',
    goals_title: 'あなたのトレーニング目標は？',
    view_all_cat: 'すべてのカテゴリー →',
    goal_1_tag: '筋力・筋肥大',
    goal_1_d: '乳糖99%カットのグラスフェッド＆ピュアホエイ',
    goal_2_tag: 'バルクアップ・増量',
    goal_2_t: 'マスゲイナー',
    goal_2_d: '細身の方のための高カロリー増量プロテイン3kg',
    goal_3_tag: '最大15%お得',
    goal_3_t: 'お得セット',
    goal_3_d: 'ホエイ＋EAA+などトレーナー厳選の定番セット',
    goal_4_tag: 'リカバリー＆ギア',
    goal_4_d: 'オメガ3、D3K2、ZMA、シェイカーなど',
    explore: '詳しく見る',
    deals_kicker: 'おすすめセール',
    deals_title: 'セール＆人気ベストセラー',
    view_all_products: 'すべての商品を見る →',
    whey_kicker: '筋肥大・リカバリー',
    whey_title: '日本製造ホエイプロテイン',
    view_all_whey: 'ホエイプロテイン一覧 →',
    pillars_kicker: 'V1 NUTRITION が選ばれる理由',
    pillars_title: '日本品質ならではのこだわり',
    pillar_1_t: '100% グラスフェッドホエイ使用',
    pillar_1_d: 'ニュージーランド産牧草牛の乳清を使用。成長ホルモン不使用で日本国内工場にて厳格にパッキング。',
    pillar_1_link: 'V1 Grass-Fed 3kgを見る →',
    pillar_2_t: '素早い吸収・お腹に優しい設計',
    pillar_2_d: '乳糖を99%カットしお腹がゴロゴロしにくい設計。トレーニング後の回復を効率よくサポートします。',
    pillar_2_link: 'V1 Pure Whey 1kgを見る →',
    pillar_3_t: '毎日続けたくなる美味しさ',
    pillar_3_d: 'メロン、ヨーグルト、黒糖ミルクティーなど日本人の好みに合わせたフレーバーでダマになりにくい溶けやすさ。',
    pillar_3_link: 'お得セットを見る →',
    mass_kicker: '健康的な増量・バルクアップ',
    mass_title: 'ウェイトゲイナー – V1 Mass Gainer',
    oos_toggle: '在庫切れ商品を表示 (3)',
    view_all: 'すべて見る →',
    founders_kicker: '創業者ストーリー · W IFBB PRO',
    founders_title: 'IFBB Pro ルオン・ホン・ソン & IFBB Pro フォン500',
    founders_read_more: 'SVFIT 公式YouTube →',
    founders_intro: '大阪で出会った筋トレを愛する2人の親友から始まったSVFIT株式会社。今や2人とも栄誉あるIFBBプロカードを獲得し、在日ベトナム人初のジム開業と日本製造サプリ「V1 Nutrition」を牽引しています。',
    milestones_title: '最新ステージ＆Vlog（Taiwan Pro · IFBB Pro）',
    milestones_sub: '2014 – 2026 · 国際大会へ挑み続けるSVFITチームの軌跡',
    watch_vlog: 'Vlogを見る',
    reviews_kicker: 'SVFIT コミュニティ',
    reviews_title: 'お客様のレビュー',
    reviews_count: '(1,240件以上の購入者レビュー)',
    verified_buyer: '✓ 購入確認済み',
    blog_kicker: 'トレーニング＆栄養コラム',
    blog_title: 'SVFIT Shop 最新記事',
    view_all_blog: 'すべての記事を読む →',
    news_kicker: '会員限定オファー',
    news_title: '10%OFFクーポン＆フラッシュセール情報を受け取る',
    news_desc: '最新の栄養ガイドやお得なキャンペーン情報をメールでお届けします。',
    news_placeholder: 'メールアドレスを入力...',
    news_btn: '登録する',
    footer_desc: '日本製造のフィットネスサプリメント「V1 Nutrition」正規販売店。日本とベトナムのフィットネスコミュニティをサポートします。',
    footer_col_info: 'インフォメーション',
    footer_about: 'SVFITについて',
    footer_guide: 'ご利用ガイド',
    footer_terms: '利用規約',
    footer_contact_link: 'お問い合わせ',
    footer_col_shop: 'ショッピング',
    footer_all_products: 'すべての商品',
    footer_account: 'マイアカウント',
    footer_col_contact: 'お問い合わせ · SVFIT 株式会社',
    footer_note: 'UI/UX リデザインコンセプト — Gymshark・Myprotein・iHerb・Coolmate 参考',
    modal_kicker: '配送エリアを選択',
    modal_title: 'どちらの地域へお届けしますか？',
    modal_desc: '選択した地域に合わせて通貨と配送方法が自動で切り替わります。',
    modal_jp_title: '日本 (JPY ¥)',
    modal_jp_desc: '24〜48時間スピード配送・全国代金引換（COD）対応',
    modal_recommended: 'おすすめ',
    modal_vn_title: 'ベトナム (VND ₫)',
    modal_vn_desc: '日本国内正規品・ベトナム全国配送対応',
    cart_title: 'ショッピングカート',
    cart_coupon_placeholder: 'クーポンコード (例: SVFIT)',
    cart_apply: '適用',
    cart_subtotal: '小計',
    cart_discount: 'クーポン割引 (SVFIT -10%)',
    cart_total: '合計金額',
    cart_checkout: 'レジに進む',
    cart_empty: 'カートは空です。<br/>V1 Nutritionの商品を追加してクーポン <strong>SVFIT</strong> で10%OFF！',
    add_to_cart: 'カートに追加',
    out_of_stock: '在庫切れ',
    flavor_prefix: 'フレーバー:',
    search_empty: '該当する商品が見つかりません:',
    toast_lang: '日本語に切り替えました',
    toast_store_jp: '日本ストア (JPY ¥) に切り替えました',
    toast_store_vn: 'ベトナムストア (VND ₫) に切り替えました',
    toast_wish_add: 'お気に入りに追加しました ♥',
    toast_wish_remove: 'お気に入りから削除しました',
    toast_cart_added: 'カートに追加しました',
    toast_coupon_ok: 'クーポン「SVFIT」を適用しました（10%OFF）！',
    toast_coupon_err: '無効なコードです。「SVFIT」を入力してください',
    toast_newsletter: '登録完了！10%OFFクーポン(SVFIT)を送信しました:'
  },
  en: {
    page_title: 'SVFIT GYM — Japanese Quality Fitness Supplements | Official Store',
    flag: '🇬🇧',
    code: 'EN',
    ann_authentic: '100% Authentic Made in Japan',
    ann_hotline: 'Free Nutrition Advice:',
    ann_coupon: 'Use code <strong>SVFIT</strong> for 10% OFF your entire order',
    nav_home: 'Home',
    nav_goals: 'Shop by Goal',
    nav_whey: 'Whey Protein',
    nav_mass: 'Mass Gainer',
    nav_deals: 'Deals',
    nav_story: 'Our Story',
    nav_blog: 'Articles',
    mobile_nav_search: 'Search',
    mobile_nav_cart: 'Cart',
    search_placeholder: 'Search Whey, Mass, Combos...',
    lang_label: 'Language',
    store_region_label: 'Delivery Region',
    store_jp: 'Japan (¥)',
    store_vn: 'Vietnam (₫)',
    hero_eyebrow: 'SPECIAL OFFER · MADE IN JAPAN',
    hero_title: 'GET <span class="text-accent">10% OFF</span><br />ALL SUPPLEMENTS<br /><span class="hero-title-sub">V1 NUTRITION</span>',
    hero_desc: 'Japan food-safety certified Grass-Fed Whey Protein & Mass Gainer — 99% reduced lactose, fast absorption, and smooth authentic flavors.',
    hero_coupon_label: 'ENTER CODE FOR 10% OFF',
    hero_copy: 'COPY',
    hero_copied: 'COPIED!',
    hero_cta_primary: 'SHOP NOW',
    hero_cta_secondary: 'SHOP BY GOAL',
    hero_proof: 'Rated <strong>4.9/5</strong> by 1,240+ athletes in Japan & Vietnam',
    hero_spec_1: 'Less Lactose<br />Easy Digestion',
    hero_spec_2: 'Japan Food Safety Certified',
    trust_1_t: '100% Made in Japan',
    trust_1_d: 'Manufactured & tested under strict Japanese standards',
    trust_2_t: 'Fast 24–48h Delivery',
    trust_2_jp: 'Nationwide Japan shipping with Cash on Delivery',
    trust_2_vn: 'Fast nationwide Vietnam shipping · COD & Bank Transfer',
    trust_3_t: '1-on-1 Coaching Support',
    trust_3_d: 'Free meal & training guidance from SVFIT coaches',
    trust_4_t: '7-Day Easy Returns',
    trust_4_d: 'Hassle-free replacement for any quality issue',
    goals_kicker: 'SHOP BY GOAL',
    goals_title: 'What is your fitness goal?',
    view_all_cat: 'View all categories →',
    goal_1_tag: 'LEAN MUSCLE',
    goal_1_d: 'Grass-Fed & Pure Whey with 99% less lactose',
    goal_2_tag: 'WEIGHT GAIN',
    goal_2_t: 'Mass Gainer',
    goal_2_d: 'V1 Mass Gainer 3kg clean calories for hardgainers',
    goal_3_tag: 'SAVE UP TO 15%',
    goal_3_t: 'Value Bundles',
    goal_3_d: 'Coach-curated bundles for bulking & recovery',
    goal_4_tag: 'RECOVERY & GEAR',
    goal_4_d: 'Omega-3, D3K2, ZMA & leak-proof gym shakers',
    explore: 'Explore',
    deals_kicker: 'FEATURED OFFERS',
    deals_title: 'Best Sellers & Hot Deals',
    view_all_products: 'View all products →',
    whey_kicker: 'MUSCLE & RECOVERY',
    whey_title: 'Japanese Standard Whey Protein',
    view_all_whey: 'View all Whey Protein →',
    pillars_kicker: 'WHY V1 NUTRITION?',
    pillars_title: 'Japanese quality you can taste & trust',
    pillar_1_t: '100% Pure Grass-Fed Whey',
    pillar_1_d: 'Sourced from pasture-raised New Zealand cows, hormone-free, packaged in certified Japanese facilities.',
    pillar_1_link: 'Shop V1 Grass-Fed 3kg →',
    pillar_2_t: 'Fast Absorption, Gentle Digestion',
    pillar_2_d: 'Up to 99% lactose reduced to prevent bloating, packed with essential amino acids for rapid recovery.',
    pillar_2_link: 'Shop V1 Pure Whey 1kg →',
    pillar_3_t: 'Delicious Everyday Flavors',
    pillar_3_d: 'Japanese Melon, Refreshing Yogurt, and Brown Sugar Milk Tea — mixes smoothly in seconds.',
    pillar_3_link: 'Shop Value Bundles →',
    mass_kicker: 'CLEAN BULKING · HARDGAINERS',
    mass_title: 'Mass Gainer – V1 Mass Gainer',
    oos_toggle: 'Show out-of-stock items (3)',
    view_all: 'View all →',
    founders_kicker: 'FOUNDERS STORY · DUAL IFBB PROS',
    founders_title: 'IFBB Pro Luong Hong Son & IFBB Pro Phong 500',
    founders_read_more: 'SVFIT Official YouTube →',
    founders_intro: 'Founded by two best friends in Osaka, both SVFIT Inc. co-founders have now earned prestigious IFBB Pro Cards — opening the first Vietnamese gym in Japan (2019) and crafting Made-in-Japan V1 Nutrition supplements.',
    milestones_title: 'Latest Moments & Vlogs (Taiwan Pro · IFBB Pro)',
    milestones_sub: '2014 – 2026 · The international journey of the SVFIT Pro duo',
    watch_vlog: 'Watch Vlog',
    reviews_kicker: 'SVFIT COMMUNITY',
    reviews_title: 'What our customers say',
    reviews_count: '(1,240+ verified reviews)',
    verified_buyer: '✓ Verified Buyer',
    blog_kicker: 'TRAINING & NUTRITION',
    blog_title: 'Latest from SVFIT Blog',
    view_all_blog: 'View all articles →',
    news_kicker: 'EXCLUSIVE PERKS',
    news_title: 'Get 10% OFF & Early Flash Sale Access',
    news_desc: 'Receive Japanese nutrition guides and exclusive monthly deals from the SVFIT GYM team.',
    news_placeholder: 'Enter your email address...',
    news_btn: 'Subscribe',
    footer_desc: 'Official distributor of Made-in-Japan V1 Nutrition supplements. Empowering fitness enthusiasts across Japan & Vietnam.',
    footer_col_info: 'Information',
    footer_about: 'About SVFIT',
    footer_guide: 'Shopping Guide',
    footer_terms: 'Terms of Service',
    footer_contact_link: 'Contact Support',
    footer_col_shop: 'Shop',
    footer_all_products: 'All Products',
    footer_account: 'My Account',
    footer_col_contact: 'Contact SVFIT Inc.',
    footer_note: 'UI/UX Redesign Concept — Inspired by Gymshark, Myprotein, iHerb & Coolmate',
    modal_kicker: 'SELECT DELIVERY REGION',
    modal_title: 'Where would you like your order shipped?',
    modal_desc: 'Currency and shipping options will update automatically for your region.',
    modal_jp_title: 'JAPAN (JPY ¥)',
    modal_jp_desc: 'Fast 24–48h delivery · Nationwide Cash on Delivery',
    modal_recommended: 'RECOMMENDED',
    modal_vn_title: 'VIETNAM (VND ₫)',
    modal_vn_desc: 'Authentic Japanese domestic stock · Nationwide delivery',
    cart_title: 'Your Cart',
    cart_coupon_placeholder: 'Promo code (e.g. SVFIT)',
    cart_apply: 'Apply',
    cart_subtotal: 'Subtotal',
    cart_discount: 'Promo Code (SVFIT -10%)',
    cart_total: 'Total',
    cart_checkout: 'PROCEED TO CHECKOUT',
    cart_empty: 'Your cart is empty.<br/>Add V1 Nutrition products and use code <strong>SVFIT</strong> for 10% OFF!',
    add_to_cart: 'Add to Cart',
    out_of_stock: 'Out of Stock',
    flavor_prefix: 'Flavor:',
    search_empty: 'No products found for',
    toast_lang: 'Switched language to English',
    toast_store_jp: 'Switched to Japan Store (JPY ¥)',
    toast_store_vn: 'Switched to Vietnam Store (VND ₫)',
    toast_wish_add: 'Added to Wishlist ♥',
    toast_wish_remove: 'Removed from Wishlist',
    toast_cart_added: 'Added to Cart',
    toast_coupon_ok: 'Promo code SVFIT applied — 10% OFF!',
    toast_coupon_err: 'Invalid code. Try entering: SVFIT',
    toast_newsletter: 'Subscribed! 10% OFF code (SVFIT) sent to'
  }
};

// ============================================================================
// Localized Product Catalog (VI / JA / EN)
// ============================================================================
const PRODUCTS = [
  {
    id: 'combo-whey-eaa',
    sections: ['deals', 'whey'],
    title: {
      vi: 'COMBO V1 WHEY PROTEIN 3KG + V1 EAA+ – Hỗ Trợ Tăng Cơ, Phục Hồi',
      ja: 'V1 ホエイプロテイン 3kg + V1 EAA+ お得セット（筋肥大・リカバリー）',
      en: 'COMBO V1 Whey Protein 3kg + V1 EAA+ – Muscle Growth & Recovery'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2026/10/5f43a3db-6a86-4272-aa56-2a6754b646e0-800x800.png',
    url: 'https://svfitshop.com/cua-hang/combo-tiet-kiem/combo-v1-whey-protein-3kg-v1-eaa-ho-tro-tang-co-phuc-hoi/',
    priceJpy: 20500,
    oldPriceJpy: 23000,
    badge: { vi: '-11%', ja: '-11%', en: '-11%' },
    badgeType: 'sale',
    rating: 4.9,
    reviews: 142,
    spec: { vi: 'Combo 3kg + EAA+', ja: '3kg + EAA+ セット', en: '3kg + EAA+ Bundle' },
    flavors: ['melon', 'milktea', 'yogurt'],
    inStock: true
  },
  {
    id: 'combo-tang-can-tiet-kiem',
    sections: ['deals', 'mass'],
    title: {
      vi: 'Combo Tăng Cân Tăng Cơ Tiết Kiệm Cùng V1 Nutrition',
      ja: 'V1 Nutrition 増量＆筋肥大 バリューセット',
      en: 'V1 Nutrition Lean Bulk & Muscle Value Bundle'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2024/11/V1-PRO-33-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/tang-can-tang-co-nac-cung-v1-nutrition/',
    priceJpy: 28500,
    oldPriceJpy: 31860,
    badge: { vi: '-11%', ja: '-11%', en: '-11%' },
    badgeType: 'sale',
    rating: 5.0,
    reviews: 96,
    spec: { vi: 'Combo Tiết Kiệm', ja: 'お得セット', en: 'Value Bundle' },
    flavors: ['chocolate', 'milktea'],
    inStock: true
  },
  {
    id: 'shaker-700ml',
    sections: ['deals'],
    title: {
      vi: 'Bình Lắc Thể Thao Shaker 700ml Chống Rò Rỉ',
      ja: 'スポーツプロテインシェイカー 700ml（漏れ防止設計）',
      en: 'Leak-Proof Gym Protein Shaker 700ml'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2017/10/Anh-dang-web-15-800x671.png',
    url: 'https://svfitshop.com/cua-hang/quan-ao-phu-kien/myprotein-shaker-700ml/',
    priceJpy: 1000,
    oldPriceJpy: 1500,
    badge: { vi: '-33%', ja: '-33%', en: '-33%' },
    badgeType: 'sale',
    rating: 4.8,
    reviews: 215,
    spec: { vi: '700ml · BPA Free', ja: '700ml · BPAフリー', en: '700ml · BPA Free' },
    flavors: [],
    inStock: true
  },
  {
    id: 'v1-whey-grass-fed-3kg',
    sections: ['deals', 'whey'],
    title: {
      vi: 'V1 Whey Protein Grass-Fed 3kg (100 Servings) – Made In Japan',
      ja: 'V1 グラスフェッド ホエイプロテイン 3kg（約100食分・国内製造）',
      en: 'V1 Grass-Fed Whey Protein 3kg (100 Servings) – Made In Japan'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2020/09/V1-PRO-5-800x671.png',
    url: 'https://svfitshop.com/cua-hang/whey-protein/v1-whey-protein-grass-fed-3kg-100serving-made-in-japan/',
    priceJpy: 17480,
    oldPriceJpy: null,
    badge: { vi: 'BÁN CHẠY', ja: '人気No.1', en: 'BEST SELLER' },
    badgeType: 'best',
    rating: 4.9,
    reviews: 318,
    spec: { vi: '3kg · 100 lần dùng', ja: '3kg · 約100食分', en: '3kg · 100 servings' },
    flavors: ['melon', 'yogurt', 'milktea'],
    inStock: true
  },
  {
    id: 'v1-pure-whey-1kg',
    sections: ['whey'],
    title: {
      vi: 'V1 Pure Whey Protein 1kg – Giảm 99% Lactose – Sản Xuất Tại Nhật Bản',
      ja: 'V1 ピュアホエイプロテイン 1kg（乳糖99%カット・国内製造）',
      en: 'V1 Pure Whey Protein 1kg – 99% Less Lactose – Made In Japan'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2026/10/V1-PURE-YOGURT-800x671.png',
    url: 'https://svfitshop.com/cua-hang/whey-protein/v1-pure-whey-protein-1kg-giam-99-lactose-san-xuat-tai-nhat-ban/',
    priceJpy: 7130,
    oldPriceJpy: null,
    badge: { vi: '99% ÍT LACTOSE', ja: '乳糖99%カット', en: '99% LESS LACTOSE' },
    badgeType: 'best',
    rating: 4.9,
    reviews: 184,
    spec: { vi: '1kg · 33 lần dùng', ja: '1kg · 約33食分', en: '1kg · 33 servings' },
    flavors: ['yogurt', 'melon'],
    inStock: true
  },
  {
    id: 'v1-whey-grass-fed-900g',
    sections: ['whey'],
    title: {
      vi: 'V1 Whey Protein Grass-Fed 900g (30 Servings) – Made In Japan',
      ja: 'V1 グラスフェッド ホエイプロテイン 900g（約30食分・国内製造）',
      en: 'V1 Grass-Fed Whey Protein 900g (30 Servings) – Made In Japan'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2026/09/59-1-800x671.png',
    url: 'https://svfitshop.com/cua-hang/whey-protein/v1-whey-protein-grass-fed-900g-30servings-made-in-japan/',
    priceJpy: 6580,
    oldPriceJpy: null,
    badge: { vi: 'GRASS-FED', ja: 'グラスフェッド', en: 'GRASS-FED' },
    badgeType: 'best',
    rating: 4.9,
    reviews: 127,
    spec: { vi: '900g · 30 lần dùng', ja: '900g · 約30食分', en: '900g · 30 servings' },
    flavors: ['milktea', 'melon', 'yogurt'],
    inStock: true
  },
  {
    id: 'dinh-duong-nguoi-gay',
    sections: ['mass'],
    title: {
      vi: 'Dinh Dưỡng Cho Người Gầy (V1 Mass + Omega + D3K2)',
      ja: '細身の方のための増量栄養セット（V1 Mass + オメガ3 + D3K2）',
      en: 'Hardgainer Nutrition Stack (V1 Mass + Omega-3 + D3K2)'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2026/06/Anh-dang-web-47-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/dinh-duong-cho-nguoi-gay-v1-mass-omega-d3k2/',
    priceJpy: 16400,
    priceMaxJpy: 17300,
    oldPriceJpy: null,
    badge: { vi: 'BÁN CHẠY', ja: '人気No.1', en: 'BEST SELLER' },
    badgeType: 'best',
    rating: 4.9,
    reviews: 112,
    spec: { vi: 'Combo 3 món', ja: '3点セット', en: '3-Item Stack' },
    flavors: ['chocolate', 'lemon'],
    inStock: true
  },
  {
    id: 'combo-tang-can-khoe-manh',
    sections: ['mass'],
    title: {
      vi: 'Combo Tăng Cân Khỏe Mạnh (V1 Mass + Omega 200v + ZMA)',
      ja: '健康増量セット（V1 Mass + オメガ3 200粒 + ZMA）',
      en: 'Healthy Weight Gain Stack (V1 Mass + Omega 200caps + ZMA)'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2023/10/Anh-dang-web-48-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/set-tang-can-cho-nguoi-gay-v1-mass-omega-200v-zma/',
    priceJpy: 18900,
    oldPriceJpy: null,
    badge: null,
    badgeType: null,
    rating: 4.8,
    reviews: 74,
    spec: { vi: 'Mass + Omega + ZMA', ja: 'Mass + オメガ + ZMA', en: 'Mass + Omega + ZMA' },
    flavors: ['chocolate'],
    inStock: true
  },
  {
    id: 'v1-mass-gainer-3kg',
    sections: ['mass'],
    title: {
      vi: 'V1 Mass Gainer 3kg – Siêu Tăng Cân Tăng Cơ Nạc Số 1 Nhật Bản',
      ja: 'V1 マスゲイナー 3kg – 日本品質バルクアップ増量プロテイン',
      en: 'V1 Mass Gainer 3kg – Clean Bulking & Lean Mass Formula'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2026/06/Anh-dang-web-6-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/v1-mass-gainer-3kg/',
    priceJpy: 8900,
    oldPriceJpy: null,
    badge: { vi: 'MADE IN JAPAN', ja: '国内製造', en: 'MADE IN JAPAN' },
    badgeType: 'best',
    rating: 4.9,
    reviews: 203,
    spec: { vi: '3kg · Giàu Calo', ja: '3kg · 高カロリー', en: '3kg · High Calorie' },
    flavors: ['chocolate', 'milktea'],
    inStock: true
  },
  {
    id: 'bo-sung-nac-oos',
    sections: ['mass'],
    title: {
      vi: 'Bổ Sung Dinh Dưỡng – Cải Thiện Hấp Thu (V1 Mass + Omega 200v + NAC 100v)',
      ja: '吸収サポート栄養セット（V1 Mass + オメガ3 200粒 + NAC 100粒）',
      en: 'Nutrient Absorption Stack (V1 Mass + Omega 200caps + NAC 100caps)'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2023/04/Anh-dang-web-1-1-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/set-tang-can-cung-v1/',
    priceJpy: 16800,
    oldPriceJpy: null,
    badge: { vi: 'HẾT HÀNG', ja: '在庫切れ', en: 'OUT OF STOCK' },
    badgeType: 'oos',
    rating: 4.8,
    reviews: 41,
    spec: { vi: 'Combo 3 món', ja: '3点セット', en: '3-Item Stack' },
    flavors: [],
    inStock: false
  },
  {
    id: 'myprotein-malto-oos',
    sections: ['mass'],
    title: {
      vi: 'Myprotein Maltodextrin Carbs Bổ Sung Tinh Bột Giúp Tăng Cân Nhanh 2,5Kg',
      ja: 'Myprotein マルトデキストリン 糖質カーボパウダー 2.5kg',
      en: 'Myprotein Maltodextrin Fast-Digesting Carbs 2.5kg'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2023/01/e71c4f0d-9c12-4a78-84bc-a70205ae16e4-800x670.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/myprotein-maltodextrin-carbs-bo-sung-tinh-bot-giup-tang-can-nhanh-25kg/',
    priceJpy: 6000,
    oldPriceJpy: null,
    badge: { vi: 'HẾT HÀNG', ja: '在庫切れ', en: 'OUT OF STOCK' },
    badgeType: 'oos',
    rating: 4.7,
    reviews: 33,
    spec: { vi: '2.5kg · Carbs', ja: '2.5kg · カーボ', en: '2.5kg · Carbs' },
    flavors: [],
    inStock: false
  },
  {
    id: 'combo-tai-nha-oos',
    sections: ['mass'],
    title: {
      vi: 'Combo Tăng Cân & Tập Luyện Tại Nhà (V1 Mass + Omega + V1 EAA + Dây)',
      ja: '自宅トレ＆増量フルセット（V1 Mass + オメガ3 + V1 EAA + チューブ）',
      en: 'Home Workout & Bulking Bundle (V1 Mass + Omega + EAA + Band)'
    },
    image: 'https://svfitshop.com/wp-content/uploads/2022/12/Anh-dang-web-4-800x671.png',
    url: 'https://svfitshop.com/cua-hang/sua-tang-can/combo-tang-can-tap-luyen-tai-nha-v1-mass-omega-v1-eaa-day/',
    priceJpy: 20000,
    oldPriceJpy: 22280,
    badge: { vi: 'HẾT HÀNG', ja: '在庫切れ', en: 'OUT OF STOCK' },
    badgeType: 'oos',
    rating: 4.9,
    reviews: 52,
    spec: { vi: 'Combo 4 món', ja: '4点セット', en: '4-Item Bundle' },
    flavors: [],
    inStock: false
  }
];

const FOUNDERS = [
  {
    id: 'hongson',
    name: {
      vi: 'IFBB Pro Lương Hồng Sơn',
      ja: 'IFBB Pro ルオン・ホン・ソン',
      en: 'IFBB Pro Luong Hong Son'
    },
    role: {
      vi: 'CO-FOUNDER · IFBB PRO ATHLETE',
      ja: '共同創業者 · IFBB PRO アスリート',
      en: 'CO-FOUNDER · IFBB PRO ATHLETE'
    },
    flameTag: { vi: 'IFBB PRO', ja: 'IFBB PRO', en: 'IFBB PRO' },
    photos: [
      {
        label: { vi: '🔥 Taiwan Pro', ja: '🔥 台湾プロ', en: '🔥 Taiwan Pro' },
        url: 'https://i.ytimg.com/vi/HI1rXWfKrUk/hqdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=HI1rXWfKrUk'
      },
      {
        label: { vi: '🏆 Sàn đấu Pro', ja: '🏆 ステージ', en: '🏆 Pro Stage' },
        url: 'https://svfitshop.com/wp-content/uploads/2022/03/257759146_2582161605260608_5064954768666201778_n.jpg',
        videoUrl: 'https://svfitshop.com/chang-trai-viet-47-kg-thanh-nha-vo-dich-the-hinh-nhat-ban/'
      },
      {
        label: { vi: '⚡ 2 Days Out', ja: '⚡ 大会2日前', en: '⚡ 2 Days Out' },
        url: 'https://i.ytimg.com/vi/lXiwQSxvYeo/hqdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=lXiwQSxvYeo'
      }
    ],
    badges: [
      { vi: '🏆 IFBB Pro Card', ja: '🏆 IFBB プロカード', en: '🏆 IFBB Pro Card' },
      { vi: '🥇 Olympia Amateur Japan', ja: '🥇 Olympia Amateur Japan', en: '🥇 Olympia Amateur Japan' },
      { vi: '🇹🇼 Taiwan Pro Show', ja: '🇹🇼 台湾プロ参戦', en: '🇹🇼 Taiwan Pro Show' }
    ],
    bio: {
      vi: 'Sang Nhật du học năm 2014 và từng sụt còn 47kg vì áp lực làm thêm 8–12 tiếng/ngày. Tự học gym & dinh dưỡng từ con số 0, vô địch Olympia Amateur Japan 2021 để giành thẻ IFBB Pro, mở phòng gym Việt đầu tiên tại Osaka và liên tục chinh chiến tại các đấu trường quốc tế như Taiwan Pro.',
      ja: '2014年に留学生として来日し、体重47kgから独学で筋トレをスタート。2021年Olympia Amateur Japan優勝でIFBBプロカードを獲得し、大阪初のベトナム人経営ジムを開業。現在もTaiwan Proなど国際大会の第一線で活躍中。',
      en: 'Arrived in Japan as a 47kg student in 2014 and self-taught bodybuilding from scratch. Won Olympia Amateur Japan 2021 for his IFBB Pro Card, opened Osaka’s first Vietnamese gym, and continues competing on major stages like Taiwan Pro.'
    },
    quote: {
      vi: '“Thất bại ở đâu phải đứng lên ở đó — xây dựng thương hiệu thực phẩm bổ sung Việt ngay trên đất Nhật là điều hạnh phúc hơn mọi tiền bạc.”',
      ja: '「転んだ場所から立ち上がる。日本でベトナム発のスポーツ栄養ブランドを築くことは、お金以上の誇りです。」',
      en: '“Rise where you fell — building a Vietnamese-founded supplement brand right here in Japan brings greater joy than money ever could.”'
    }
  },
  {
    id: 'phong500',
    name: {
      vi: 'IFBB Pro Phong 500 (Phong500man)',
      ja: 'IFBB Pro フォン500（Phong500man）',
      en: 'IFBB Pro Phong 500 (Phong500man)'
    },
    role: {
      vi: 'CO-FOUNDER · IFBB PRO BODYBUILDING',
      ja: '共同創業者 · IFBB PRO ボディビル',
      en: 'CO-FOUNDER · IFBB PRO BODYBUILDING'
    },
    flameTag: { vi: 'NEW PRO 🏆', ja: 'NEW PRO 🏆', en: 'NEW PRO 🏆' },
    photos: [
      {
        label: { vi: '🏆 Nhận Pro Card', ja: '🏆 プロ獲得', en: '🏆 Pro Card Win' },
        url: 'https://i.ytimg.com/vi/NGZOVR-s0kU/hqdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=NGZOVR-s0kU'
      },
      {
        label: { vi: '🥇 HCV Taiwan', ja: '🥇 台湾金メダル', en: '🥇 Taiwan Gold' },
        url: 'https://i.ytimg.com/vi/fpaxcg_Knp0/hqdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=fpaxcg_Knp0'
      },
      {
        label: { vi: '💪 Tập cùng Sơn', ja: '💪 合同トレ', en: '💪 Push Day Duo' },
        url: 'https://i.ytimg.com/vi/f5Ysfbc4hMk/hqdefault.jpg',
        videoUrl: 'https://www.youtube.com/watch?v=f5Ysfbc4hMk'
      }
    ],
    badges: [
      { vi: '🏆 IFBB Pro Bodybuilding', ja: '🏆 IFBB プロボディビル', en: '🏆 IFBB Pro Bodybuilding' },
      { vi: '🥇 HCV Taiwan Pro Qualifier', ja: '🥇 台湾予選 優勝', en: '🥇 Taiwan Pro Qualifier Gold' },
      { vi: '🔥 Co-Founder SVFIT', ja: '🔥 SVFIT 共同創業者', en: '🔥 SVFIT Co-Founder' }
    ],
    bio: {
      vi: 'Người bạn thân đồng sáng lập SVFIT 株式会社 cùng Hồng Sơn từ những ngày đầu tay trắng tại Osaka. Vừa xuất sắc giành HCV & chính thức nhận tấm thẻ IFBB Pro Card hạng mục Bodybuilding danh giá tại Taiwan Pro Qualifier sau hành trình 10 năm kỷ luật thép.',
      ja: '大阪でゼロからSVFIT株式会社を立ち上げた共同創業者。10年間の揺るぎない努力の末、Taiwan Pro Qualifierボディビル部門で見事優勝し、念願のIFBBプロカードを正式獲得しました。',
      en: 'Co-founder of SVFIT Inc. alongside Hong Son since day one in Osaka. After 10 years of relentless discipline, he captured Gold and officially earned his prestigious IFBB Pro Card in Bodybuilding at the Taiwan Pro Qualifier.'
    },
    quote: {
      vi: '“10 năm chờ một khoảnh khắc — từ hai anh em bắt đầu bằng đam mê, SVFIT ra đời để mang nguồn dinh dưỡng chuẩn Nhật an toàn nhất tới anh em gymer.”',
      ja: '「10年間追い求めた夢の瞬間。情熱と規律から始まったSVFITで、最高の日本品質サプリをトレーニーに届けます。」',
      en: '“10 years in the making — born from pure passion and discipline, SVFIT delivers the safest Japanese-standard nutrition to every athlete.”'
    }
  }
];

const MILESTONES = [
  {
    year: 'MỚI NHẤT · TAIWAN PRO',
    isVideo: true,
    url: 'https://www.youtube.com/watch?v=NGZOVR-s0kU',
    image: 'https://i.ytimg.com/vi/NGZOVR-s0kU/hqdefault.jpg',
    title: {
      vi: 'Phong500man nhận IFBB Pro Card Bodybuilding',
      ja: 'Phong500man IFBBプロカード獲得の瞬間',
      en: 'Phong500man Wins IFBB Pro Card Bodybuilding'
    },
    desc: {
      vi: 'Khoảnh khắc lịch sử tại Taiwan Pro Qualifier — cả hai nhà sáng lập SVFIT đều là IFBB Pro!',
      ja: 'Taiwan Pro Qualifierでの歴史的瞬間！SVFIT共同創業者2人ともIFBB Proに。',
      en: 'Historic moment at Taiwan Pro Qualifier — both SVFIT founders are now IFBB Pros!'
    }
  },
  {
    year: 'ROAD TO TAIWAN PRO',
    isVideo: true,
    url: 'https://www.youtube.com/watch?v=f5Ysfbc4hMk',
    image: 'https://i.ytimg.com/vi/f5Ysfbc4hMk/hqdefault.jpg',
    title: {
      vi: 'Push Day bùng nổ: Hồng Sơn × Phong 500',
      ja: 'ホン・ソン × フォン500 合同プッシュデー',
      en: 'Explosive Push Day: Hong Son × Phong 500'
    },
    desc: {
      vi: 'Buổi tập chuẩn bị thi đấu quốc tế của bộ đôi nhà sáng lập SVFIT - TEAM.',
      ja: '国際大会に向けたSVFIT-TEAM創業者コンビのガチ合同トレーニング。',
      en: 'Intense pre-contest training session with the SVFIT - TEAM co-founding duo.'
    }
  },
  {
    year: '13 / 11 / 2021',
    isVideo: false,
    url: 'https://svfitshop.com/chang-trai-viet-47-kg-thanh-nha-vo-dich-the-hinh-nhat-ban/',
    image: 'https://vcdn-giadinh.vnecdn.net/2021/12/16/the-duc-22-6144-1639621942.jpg',
    title: {
      vi: 'Đăng quang Olympia Amateur Japan',
      ja: 'Olympia Amateur Japan 優勝',
      en: 'Olympia Amateur Japan Champion'
    },
    desc: {
      vi: 'Lương Hồng Sơn chinh phục sàn đấu danh giá tại Nhật Bản và nhận thẻ IFBB Pro Card.',
      ja: '日本最高峰のステージを制し、ルオン・ホン・ソンがIFBBプロカードを獲得。',
      en: 'Luong Hong Son conquered Japan’s premier stage to claim his IFBB Pro Card.'
    }
  },
  {
    year: '2014 → 2026',
    isVideo: false,
    url: 'https://svfitshop.com/gioi-thieu/',
    image: 'https://vcdn-giadinh.vnecdn.net/2021/12/16/the-duc-11-4665-1639621942.jpg',
    title: {
      vi: 'Hành trình 47kg → SVFIT Osaka',
      ja: '体重47kgからの軌跡 → SVFIT大阪',
      en: 'From 47kg Student to SVFIT Osaka'
    },
    desc: {
      vi: 'Từ chàng du học sinh 47kg tới phòng gym Việt đầu tiên tại Osaka & thương hiệu V1 Nutrition.',
      ja: '47kgの留学生から大阪初のベトナム人ジム＆V1 Nutritionブランドへ。',
      en: 'From a 47kg student to Osaka’s first Vietnamese gym and V1 Nutrition.'
    }
  }
];

const REVIEWS = [
  {
    avatar: 'MT',
    author: { vi: 'Minh Tuấn · Osaka', ja: 'ミン・トゥアン · 大阪', en: 'Minh Tuan · Osaka' },
    bought: {
      vi: 'Đã mua: V1 Pure Whey Protein 1kg',
      ja: '購入商品: V1 ピュアホエイプロテイン 1kg',
      en: 'Purchased: V1 Pure Whey Protein 1kg'
    },
    text: {
      vi: '"Mình hay bị đầy bụng khi uống whey thường nhưng chuyển sang V1 Pure Whey vị sữa chua thì cực kỳ êm bụng, tan nhanh không vón cục. Ship về Osaka đúng 1 ngày là nhận được!"',
      ja: '「普通のホエイはお腹が張りやすいのですが、V1ピュアホエイのヨーグルト味は乳糖99%カットでお腹に優しく、ダマにならずすぐ溶けます。大阪まで翌日に届きました！」',
      en: '"Regular whey always gave me bloating, but V1 Pure Whey Yogurt is super gentle on my stomach and mixes effortlessly. Arrived in Osaka the very next day!"'
    }
  },
  {
    avatar: 'ĐH',
    author: { vi: 'Đức Huy · Tokyo', ja: 'ドゥック・フイ · 東京', en: 'Duc Huy · Tokyo' },
    bought: {
      vi: 'Đã mua: Dinh dưỡng cho người gầy',
      ja: '購入商品: 細身の方のための増量栄養セット',
      en: 'Purchased: Hardgainer Nutrition Stack'
    },
    text: {
      vi: '"Combo V1 Mass + Omega + D3K2 dùng 2 tháng tăng được 4kg mà không bị tích mỡ bụng nhiều. Các bạn tư vấn bên SVFIT hỗ trợ thực đơn và lịch tập rất có tâm."',
      ja: '「V1 Mass＋オメガ3＋D3K2のセットを2ヶ月続けて、余計な脂肪をつけずに4kg増量できました。SVFITのスタッフさんが食事メニューも丁寧に相談に乗ってくれて安心です。」',
      en: '"Used the V1 Mass + Omega + D3K2 stack for 2 months and gained 4kg of lean weight. The SVFIT team also gave me a super helpful meal and workout plan."'
    }
  },
  {
    avatar: 'QL',
    author: { vi: 'Quốc Long · Nagoya', ja: 'クオック・ロン · 名古屋', en: 'Quoc Long · Nagoya' },
    bought: {
      vi: 'Đã mua: Combo V1 Whey 3kg + EAA+',
      ja: '購入商品: V1 ホエイ 3kg + EAA+ セット',
      en: 'Purchased: Combo V1 Whey 3kg + EAA+'
    },
    text: {
      vi: '"Mua bịch Grass-Fed 3kg kèm EAA+ tính ra rất kinh tế cho anh em đi làm ở Nhật. Vị dưa lưới thơm thanh, không bị ngọt gắt như mấy hãng Mỹ."',
      ja: '「グラスフェッド3kgとEAA+のセットはコスパ抜群。メロン味は甘すぎずすっきりしていて、海外ブランドより断然飲みやすいです。」',
      en: '"The 3kg Grass-Fed + EAA+ bundle is amazing value in Japan. The Melon flavor is light and refreshing — not overly sweet like many US brands."'
    }
  }
];

const BLOG_POSTS = [
  {
    title: {
      vi: 'Whey Grass-Fed là gì? Khác gì whey thông thường?',
      ja: 'グラスフェッドホエイとは？通常のホエイプロテインとの違いを解説',
      en: 'What Is Grass-Fed Whey? How It Differs From Regular Whey'
    },
    date: { vi: '9 Tháng 10, 2026', ja: '2026年10月9日', en: 'Oct 9, 2026' },
    category: { vi: 'Kiến thức Whey', ja: 'ホエイ基礎知識', en: 'Whey Guide' },
    image: 'https://svfitshop.com/wp-content/uploads/2020/09/589423f7-7682-4964-9a18-9e82a0338116-1024x1024.png',
    link: 'https://svfitshop.com/whey-grass-fed-la-gi-khac-gi-whey-thong-thuong/'
  },
  {
    title: {
      vi: 'Combo V1 Protein + EAA+ giá ưu đãi tại SVFITSHOP',
      ja: '【期間限定】V1プロテイン＋EAA+ お得セットキャンペーン',
      en: 'Special Offer: V1 Protein + EAA+ Value Bundle at SVFITSHOP'
    },
    date: { vi: '9 Tháng 10, 2026', ja: '2026年10月9日', en: 'Oct 9, 2026' },
    category: { vi: 'Khuyến mãi Nhật Bản', ja: '日本限定セール', en: 'Japan Deals' },
    image: 'https://svfitshop.com/wp-content/uploads/2026/10/5f43a3db-6a86-4272-aa56-2a6754b646e0-800x800.png',
    link: 'https://svfitshop.com/combo-v1-protein-eaa-khuyen-mai-thang-10/'
  },
  {
    title: {
      vi: 'Probiotics – Lợi khuẩn đường ruột và những điều gymer nên biết',
      ja: 'プロバイオティクス（善玉菌）と筋トレ・栄養吸収の関係',
      en: 'Probiotics & Gut Health: What Every Athlete Needs to Know'
    },
    date: { vi: '21 Tháng 10, 2023', ja: '2023年10月21日', en: 'Oct 21, 2023' },
    category: { vi: 'Dinh dưỡng', ja: '栄養コラム', en: 'Nutrition' },
    image: 'https://svfitshop.com/wp-content/uploads/2017/10/multivitamin-90v-nutri.jpg',
    link: 'https://svfitshop.com/probiotics-loi-khuan-va-nhung-dieu-nen-biet/'
  },
  {
    title: {
      vi: 'V1 Mass Gainer đạt chứng nhận Hiệp hội thanh tra vệ sinh ATTP Nhật Bản',
      ja: 'V1 Mass Gainer が日本食品衛生検査協会の品質認証を取得',
      en: 'V1 Mass Gainer Certified by Japan Food Sanitation Inspection Association'
    },
    date: { vi: '21 Tháng 10, 2023', ja: '2023年10月21日', en: 'Oct 21, 2023' },
    category: { vi: 'Chứng nhận chất lượng', ja: '品質認証', en: 'Quality Certified' },
    image: 'https://svfitshop.com/wp-content/uploads/2022/10/V1-MASS-LEMON-NUTRI--768x644.png',
    link: 'https://svfitshop.com/v1-mass-gainer-duoc-hiep-hoi-thanh-tra-ve-sinh-an-toan-thuc-pham-nhat-ban-cap-va-chung-nhan/'
  }
];

// ============================================================================
// Application State
// ============================================================================
const state = {
  lang: localStorage.getItem('svfit_lang') || 'vi',
  store: localStorage.getItem('svfit_store') || 'jp',
  wishlist: new Set(JSON.parse(localStorage.getItem('svfit_wishlist') || '[]')),
  cart: JSON.parse(localStorage.getItem('svfit_cart') || '[]'),
  selectedFlavors: {},
  founderPhotoIdx: { hongson: 0, phong500: 0 },
  couponApplied: false,
  showOosMass: false
};

// ============================================================================
// Helpers
// ============================================================================
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.vi[key] || key;
}

function loc(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj.vi || '';
}

function flavorLabel(flavorKey) {
  if (!flavorKey) return '';
  return FLAVORS[flavorKey] ? loc(FLAVORS[flavorKey]) : flavorKey;
}

function formatPrice(jpy) {
  if (state.store === 'vn') {
    const vnd = Math.round((jpy * JPY_TO_VND) / 1000) * 1000;
    return vnd.toLocaleString('vi-VN') + '₫';
  }
  return '¥' + jpy.toLocaleString('en-US');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function saveState() {
  localStorage.setItem('svfit_lang', state.lang);
  localStorage.setItem('svfit_store', state.store);
  localStorage.setItem('svfit_wishlist', JSON.stringify([...state.wishlist]));
  localStorage.setItem('svfit_cart', JSON.stringify(state.cart));
}

function applyLanguage() {
  const dict = I18N[state.lang] || I18N.vi;
  document.documentElement.lang = state.lang;
  document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  document.getElementById('activeLangFlag').textContent = dict.flag;
  document.getElementById('activeLangCode').textContent = dict.code;
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  renderStoreUI();
  renderAllSections();
  renderCart();
}

// ============================================================================
// Renderers
// ============================================================================
function renderProductCard(p) {
  const isWished = state.wishlist.has(p.id);
  const chosenFlavor = state.selectedFlavors[p.id] || (p.flavors[0] || '');
  const title = loc(p.title);
  const badgeText = loc(p.badge);
  const specText = loc(p.spec);

  const priceText = p.priceMaxJpy
    ? `${formatPrice(p.priceJpy)} – ${formatPrice(p.priceMaxJpy)}`
    : formatPrice(p.priceJpy);

  const badgeHtml = badgeText
    ? `<span class="product-badge ${p.badgeType === 'best' ? 'badge-best' : p.badgeType === 'oos' ? 'badge-oos' : ''}">${badgeText}</span>`
    : '';

  const flavorsHtml = p.flavors.length
    ? `<div class="flavor-row" role="group">
        ${p.flavors
          .map(
            (fKey) => `<button type="button" class="flavor-chip ${chosenFlavor === fKey ? 'active' : ''}" data-product-id="${p.id}" data-flavor="${fKey}">${flavorLabel(fKey)}</button>`
          )
          .join('')}
      </div>`
    : `<div class="flavor-row"></div>`;

  return `
    <article class="product-card ${p.inStock ? '' : 'is-oos'}">
      <div class="product-media">
        <a href="${p.url}" target="_blank" rel="noopener">
          <img src="${p.image}" alt="${title}" loading="lazy" />
        </a>
        ${badgeHtml}
        <button class="wish-btn ${isWished ? 'active' : ''}" type="button" data-wish-id="${p.id}" aria-label="${title}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span class="product-rating"><span class="star">★</span> ${p.rating.toFixed(1)} <span class="muted">(${p.reviews})</span></span>
          <span class="product-spec-pill">${specText}</span>
        </div>
        <h3 class="product-title">
          <a href="${p.url}" target="_blank" rel="noopener">${title}</a>
        </h3>
        ${flavorsHtml}
        <div class="product-price-row">
          <span class="price-current ${p.oldPriceJpy ? 'is-sale' : ''}">${priceText}</span>
          ${p.oldPriceJpy ? `<span class="price-old">${formatPrice(p.oldPriceJpy)}</span>` : ''}
        </div>
        <button class="add-cart-btn" type="button" data-add-id="${p.id}" ${p.inStock ? '' : 'disabled'}>
          ${
            p.inStock
              ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> ${t('add_to_cart')}`
              : t('out_of_stock')
          }
        </button>
      </div>
    </article>
  `;
}

function renderAllSections() {
  const deals = PRODUCTS.filter((p) => p.sections.includes('deals') && p.inStock);
  const whey = PRODUCTS.filter((p) => p.sections.includes('whey') && p.inStock);
  const mass = PRODUCTS.filter(
    (p) => p.sections.includes('mass') && (state.showOosMass || p.inStock)
  );

  document.getElementById('dealsGrid').innerHTML = deals.map(renderProductCard).join('');
  document.getElementById('wheyGrid').innerHTML = whey.map(renderProductCard).join('');
  document.getElementById('massGrid').innerHTML = mass.map(renderProductCard).join('');

  document.getElementById('foundersGrid').innerHTML = FOUNDERS.map((f) => {
    const activeIdx = state.founderPhotoIdx[f.id] || 0;
    const activePhoto = f.photos[activeIdx] || f.photos[0];
    return `
      <article class="founder-card">
        <div class="founder-photo-wrap">
          <img src="${activePhoto.url}" alt="${loc(f.name)}" loading="lazy" />
          <div class="founder-photo-overlay"></div>
          <!-- Animated Barbell Icon -->
          <span class="anim-icon anim-icon-barbell" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/></svg>
          </span>
          <!-- Animated Trophy Icon -->
          <span class="anim-icon anim-icon-trophy" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
          </span>
          <span class="founder-role-pill">${loc(f.role)}</span>
          <!-- Animated Pulsing Flame Badge -->
          <span class="anim-icon anim-icon-flame" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/></svg>
            ${loc(f.flameTag)}
          </span>
        </div>

        <div class="founder-gallery-bar">
          <div class="founder-photo-tabs" role="tablist">
            ${f.photos
              .map(
                (ph, idx) => `<button type="button" class="photo-tab-btn ${idx === activeIdx ? 'active' : ''}" data-founder-id="${f.id}" data-photo-idx="${idx}">${loc(ph.label)}</button>`
              )
              .join('')}
          </div>
          <a href="${activePhoto.videoUrl}" target="_blank" rel="noopener" class="founder-yt-link">
            ▶ ${t('watch_vlog')}
          </a>
        </div>

        <div class="founder-body">
          <h3 class="founder-name">${loc(f.name)}</h3>
          <div class="founder-badges">
            ${f.badges.map((b) => `<span class="founder-badge">${loc(b)}</span>`).join('')}
          </div>
          <p class="founder-bio">${loc(f.bio)}</p>
          <blockquote class="founder-quote">${loc(f.quote)}</blockquote>
        </div>
      </article>
    `;
  }).join('');

  document.getElementById('milestonesGrid').innerHTML = MILESTONES.map(
    (m) => `
      <a href="${m.url}" target="_blank" rel="noopener" class="milestone-card">
        <div class="milestone-img">
          <img src="${m.image}" alt="${loc(m.title)}" loading="lazy" />
          ${
            m.isVideo
              ? `<span class="play-pulse-badge" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></span>`
              : ''
          }
        </div>
        <div class="milestone-body">
          <span class="milestone-year">${m.year}</span>
          <h4>${loc(m.title)}</h4>
          <p>${loc(m.desc)}</p>
        </div>
      </a>
    `
  ).join('');

  document.getElementById('reviewsGrid').innerHTML = REVIEWS.map(
    (r) => `
      <article class="review-card">
        <div class="review-top">
          <div class="stars">★★★★★</div>
          <span class="verified-tag">${t('verified_buyer')}</span>
        </div>
        <p class="review-text">${loc(r.text)}</p>
        <div class="review-author">
          <div class="avatar">${r.avatar}</div>
          <div>
            <strong>${loc(r.author)}</strong>
            <span>${loc(r.bought)}</span>
          </div>
        </div>
      </article>
    `
  ).join('');

  document.getElementById('blogGrid').innerHTML = BLOG_POSTS.map(
    (post) => `
      <article class="blog-card">
        <a href="${post.link}" target="_blank" rel="noopener" class="blog-thumb">
          <img src="${post.image}" alt="${loc(post.title)}" loading="lazy" />
        </a>
        <div class="blog-body">
          <span class="blog-cat">${loc(post.category)}</span>
          <h3 class="blog-title">
            <a href="${post.link}" target="_blank" rel="noopener">${loc(post.title)}</a>
          </h3>
          <span class="blog-date">${loc(post.date)}</span>
        </div>
      </article>
    `
  ).join('');
}

function renderStoreUI() {
  const isJP = state.store === 'jp';
  document.getElementById('activeFlag').textContent = isJP ? '🇯🇵' : '🇻🇳';
  document.getElementById('activeStoreLabel').textContent = isJP ? t('store_jp') : t('store_vn');
  document.getElementById('trustShippingNote').textContent = isJP
    ? t('trust_2_jp')
    : t('trust_2_vn');

  const mobileJp = document.getElementById('mobileStoreJp');
  const mobileVn = document.getElementById('mobileStoreVn');
  if (mobileJp) mobileJp.textContent = `🇯🇵 ${t('store_jp')}`;
  if (mobileVn) mobileVn.textContent = `🇻🇳 ${t('store_vn')}`;

  document.querySelectorAll('[data-store], [data-choose-store]').forEach((btn) => {
    const val = btn.dataset.store || btn.dataset.chooseStore;
    btn.classList.toggle('active', val === state.store);
  });
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  const bottomCartCount = document.getElementById('bottomCartCount');
  if (bottomCartCount) bottomCartCount.textContent = totalQty;
  document.getElementById('cartDrawerCount').textContent = `(${totalQty})`;
  document.getElementById('wishlistCount').textContent = state.wishlist.size;

  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p>${t('cart_empty')}</p>
      </div>
    `;
    footer.hidden = true;
    return;
  }

  footer.hidden = false;
  container.innerHTML = state.cart
    .map((item, idx) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return '';
      const pTitle = loc(product.title);
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${pTitle}" />
          <div class="cart-item-info">
            <div class="cart-item-title">${pTitle}</div>
            ${item.flavor ? `<div class="cart-item-flavor">${t('flavor_prefix')} ${flavorLabel(item.flavor)}</div>` : ''}
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-delta="-1" data-cart-idx="${idx}" aria-label="-">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-cart-idx="${idx}" aria-label="+">+</button>
              </div>
              <strong>${formatPrice(product.priceJpy * item.qty)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.priceJpy * item.qty : 0);
  }, 0);

  const discount = state.couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('cartDiscountRow').hidden = !state.couponApplied;
  document.getElementById('cartDiscountAmount').textContent = '-' + formatPrice(discount);
  document.getElementById('cartTotal').textContent = formatPrice(total);
}

// ============================================================================
// Interactions & Event Listeners
// ============================================================================
function setStore(storeCode) {
  state.store = storeCode;
  saveState();
  renderStoreUI();
  renderAllSections();
  renderCart();
  showToast(storeCode === 'jp' ? t('toast_store_jp') : t('toast_store_vn'));
}

function openCart() {
  document.getElementById('cartBackdrop').hidden = false;
  document.getElementById('cartDrawer').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartBackdrop').hidden = true;
  document.getElementById('cartDrawer').hidden = true;
  document.body.style.overflow = '';
}

function openMobileNav() {
  document.getElementById('mobileNavBackdrop').hidden = false;
  document.getElementById('mobileDrawer').hidden = false;
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  document.getElementById('mobileNavBackdrop').hidden = true;
  document.getElementById('mobileDrawer').hidden = true;
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function bindEvents() {
  // Delegated product card clicks
  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish-id]');
    if (wishBtn) {
      const id = wishBtn.dataset.wishId;
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast(t('toast_wish_remove'));
      } else {
        state.wishlist.add(id);
        showToast(t('toast_wish_add'));
      }
      saveState();
      renderAllSections();
      renderCart();
      return;
    }

    const photoTab = e.target.closest('[data-founder-id]');
    if (photoTab) {
      state.founderPhotoIdx[photoTab.dataset.founderId] = Number(photoTab.dataset.photoIdx);
      renderAllSections();
      return;
    }

    const flavorBtn = e.target.closest('[data-flavor]');
    if (flavorBtn) {
      state.selectedFlavors[flavorBtn.dataset.productId] = flavorBtn.dataset.flavor;
      renderAllSections();
      return;
    }

    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      const id = addBtn.dataset.addId;
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product || !product.inStock) return;
      const flavor = state.selectedFlavors[id] || product.flavors[0] || '';
      const existing = state.cart.find((item) => item.id === id && item.flavor === flavor);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ id, flavor, qty: 1 });
      }
      saveState();
      renderCart();
      openCart();
      showToast(t('toast_cart_added'));
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.cartIdx);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      if (state.cart[idx]) {
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        saveState();
        renderCart();
      }
    }
  });

  // Language Switcher (Desktop Dropdown + Mobile Drawer)
  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open;
    langBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      saveState();
      applyLanguage();
      langMenu.hidden = true;
      langBtn.setAttribute('aria-expanded', 'false');
      closeMobileNav();
      showToast(t('toast_lang'));
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#langSwitcher')) {
      langMenu.hidden = true;
      langBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Coupon Copy Button (Hero)
  const copyBtn = document.getElementById('copyCouponBtn');
  copyBtn.addEventListener('click', async () => {
    const code = copyBtn.dataset.code;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback for non-HTTPS local preview
    }
    copyBtn.classList.add('copied');
    copyBtn.querySelector('span').textContent = t('hero_copied');
    showToast(`${t('hero_copied')} (${code})`);
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyBtn.querySelector('span').textContent = t('hero_copy');
    }, 2200);
  });

  // Cart Coupon Apply
  document.getElementById('applyCartCouponBtn').addEventListener('click', () => {
    const val = document.getElementById('cartCouponInput').value.trim().toUpperCase();
    if (val === 'SVFIT' || val === 'SVFITSHOP') {
      state.couponApplied = true;
      renderCart();
      showToast(t('toast_coupon_ok'));
    } else {
      showToast(t('toast_coupon_err'));
    }
  });

  // OOS Toggle for Mass Gainer
  document.getElementById('toggleOosMass').addEventListener('change', (e) => {
    state.showOosMass = e.target.checked;
    renderAllSections();
  });

  // Cart Drawer & Mobile Bottom Nav triggers
  document.getElementById('cartTriggerBtn').addEventListener('click', openCart);
  document.getElementById('bottomCartBtn').addEventListener('click', openCart);
  document.getElementById('bottomSearchBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => document.getElementById('mobileSearchInput').focus(), 250);
  });
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  document.getElementById('cartBackdrop').addEventListener('click', closeCart);

  // Mobile Nav Drawer
  document.getElementById('mobileMenuBtn').addEventListener('click', openMobileNav);
  document.getElementById('closeMobileNav').addEventListener('click', closeMobileNav);
  document.getElementById('mobileNavBackdrop').addEventListener('click', closeMobileNav);
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  // Store Switcher Modal & Buttons
  const storeModal = document.getElementById('storeModal');
  document.getElementById('storeSwitchBtn').addEventListener('click', () => {
    storeModal.hidden = false;
  });
  document.getElementById('closeStoreModal').addEventListener('click', () => {
    storeModal.hidden = true;
  });
  storeModal.addEventListener('click', (e) => {
    if (e.target === storeModal) storeModal.hidden = true;
  });
  document.querySelectorAll('[data-choose-store]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStore(btn.dataset.chooseStore);
      storeModal.hidden = true;
    });
  });
  document.querySelectorAll('[data-store]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStore(btn.dataset.store);
      closeMobileNav();
    });
  });

  // Live Search (Matches across VI / JA / EN product titles on both Desktop & Mobile)
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const mobileSearchDropdown = document.getElementById('mobileSearchDropdown');

  function handleSearch(query, dropdownEl) {
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdownEl.hidden = true;
      return;
    }
    const matches = PRODUCTS.filter((p) => {
      const hay = `${p.title.vi} ${p.title.ja} ${p.title.en}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 5);

    if (matches.length === 0) {
      dropdownEl.innerHTML = `<div class="search-empty">${t('search_empty')} "${query}"</div>`;
    } else {
      dropdownEl.innerHTML = matches
        .map(
          (p) => `
          <a href="${p.url}" target="_blank" rel="noopener" class="search-result-item">
            <img src="${p.image}" alt="${loc(p.title)}" />
            <div class="search-result-info">
              <div class="search-result-title">${loc(p.title)}</div>
              <div class="search-result-price">${formatPrice(p.priceJpy)} ${p.inStock ? '' : '· ' + t('out_of_stock')}</div>
            </div>
          </a>
        `
        )
        .join('');
    }
    dropdownEl.hidden = false;
  }

  searchInput.addEventListener('input', (e) => handleSearch(e.target.value, searchDropdown));
  mobileSearchInput.addEventListener('input', (e) => handleSearch(e.target.value, mobileSearchDropdown));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#searchBox')) searchDropdown.hidden = true;
    if (!e.target.closest('#mobileSearchBox')) mobileSearchDropdown.hidden = true;
  });

  mobileSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      mobileSearchDropdown.hidden = true;
      document.getElementById('deals-section').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Newsletter Submit
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    showToast(`${t('toast_newsletter')} ${input.value}`);
    input.value = '';
  });

  // Sticky Header Shadow & Scroll-to-Top
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 16);
    scrollTopBtn.hidden = y < 420;
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================================
// Init
// ============================================================================
applyLanguage();
bindEvents();
