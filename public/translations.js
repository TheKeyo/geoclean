// Translation data for GOE Cleaning website
const translations = {
    mn: {
        // Navigation
        'nav_home': 'Нүүр',
        'nav_about': 'Бидний тухай',
        'nav_services': 'Үйлчилгээ',
        'nav_portfolio': 'Бидний ажил',
        'nav_order': 'Захиалга өгөх',
        'nav_contact': 'Холбогдох',
        'nav_admin': 'Админ',
        
        // Hero Section
        'hero_title': 'Goe Cleaning <span class="accent">LLC</span>',
        'hero_subtitle': '2025 оноос одоог хүртэл бид нэр хүндтэй 30 гаруй байгууллагатай хамтран ажиллаж байна. Яагаад дараагынх нь та байж болохгүй гэж?',
        'hero_cta': 'Захиалга өгөх',
        'hero_bottom_text': 'Хамтран ажиллахад таатай байна.',
        
        // About Section
        'about_title': 'Бидний тухай',
        'about_quality_title': 'Чанарын баталгаа',
        'about_quality_desc': 'ISO 41001:2018 стандарт баримтлан ажилладаг ба бүрэн даатгалтай.',
        'about_team_title': 'Мэргэжлийн баг',
        'about_team_desc': 'Солонгос улсад мэргэшсэн, 5-10 жилийн туршлагатай мэргэжилтэнгүүд.',
        'about_eco_title': 'Эко технологи',
        'about_eco_desc1': 'Nano технологи - 4 өнгийн кодтой алчуур',
        'about_eco_desc2': 'HEPA шүүлтүүр - хүний биед хоргүй эко бодисууд.',
        
        // Services Section
        'services_title': 'Үйлчилгээ',
        'service_construction_title': 'Барилгын дараах',
        'service_construction_desc': 'Барилгын дараах цэвэрлэгээ нь барилгын ажлын явцад үүссэн тоос, шороо, үлдэгдэл хог хаягдлыг бүрэн арилгаж, орчныг цэвэр, аюулгүй, ашиглахад бүрэн бэлэн болгох цогц үйлчилгээ юм. Манай мэргэжлийн баг стандартын дагуу чанартай гүйцэтгэнэ.',
        'service_office_title': 'Оффис',
        'service_office_desc': 'Оффисын цэвэрлэгээ нь ажлын орчны тав тух, эрүүл ахуйг хангаж, ажилчдын бүтээмжийг нэмэгдүүлэхэд чухал үүрэгтэй. Манай туршлагатай хамт олон оффисын бүх талбайг мэргэжлийн түвшинд цэвэрлэж, цэвэр, эмх цэгцтэй ажлын орчныг бүрдүүлнэ.',
        'service_residential_title': 'Айл гэр',
        'service_residential_desc': 'Таны гэр бүлийн эрүүл, тав тухтай амьдрах орчныг бүрдүүлэх зорилгоор айл гэрийн цэвэрлэгээг чанарын өндөр түвшинд гүйцэтгэнэ. Бид таны цагийг хэмнэж, цэвэр тохилог орчинг бий болгоход анхааран ажилладаг.',
        'service_window_title': 'Цонх, Фасад',
        'service_window_desc': 'Цонх болон фасадын цэвэрлэгээг өндөрт ажиллах зориулалтын мэргэжлийн тоног төхөөрөмж, аюулгүй ажиллагааны стандартын дагуу гүйцэтгэж, барилгын өнгө үзэмжийг сэргээнэ.',
        
        // Portfolio Section
        'portfolio_title': 'Бидний хийсэн ажлууд',
        'portfolio_mongol_bank': 'Монгол Банк Төв Оффис',
        'portfolio_mongol_bank_desc': 'Улаанбаатар төвийн банкны төв оффисын бүрэн цэвэрлэгээ',
        'portfolio_category_office': 'Оффис',
        'portfolio_mongol_tower': 'Монгол Тауэр',
        'portfolio_mongol_tower_desc': 'Өндөр орон сууцны комплексийн цэвэрлэгээ',
        'portfolio_shangri_la': 'Шангри-Ла Зочид буудал',
        'portfolio_shangri_la_desc': '5 одын зочид буудлын үйл ажиллагааны цэвэрлэгээ',
        'portfolio_central_tower': 'Сентрал Тауэр Оффис',
        'portfolio_central_tower_desc': 'Төвийн бизнес дүүргийн оффисын цэвэрлэгээ',
        'portfolio_ub_palace': 'УБ Палас',
        'portfolio_ub_palace_desc': 'Орон сууцны байрны бүрэн цэвэрлэгээ',
        'portfolio_blue_monster': 'Блу Монстр Ресторан',
        'portfolio_blue_monster_desc': 'Рестораны дотоод орчны цэвэрлэгээ',
        'portfolio_stock_exchange': 'Үнэт Цаасны Бирж',
        'portfolio_stock_exchange_desc': 'Санхүүгийн байгууллагын цэвэрлэгээ',
        'portfolio_national_university': 'МУИС',
        'portfolio_national_university_desc': 'Их сургуулийн байрны цэвэрлэгээ',
        'portfolio_khan_bank': 'Хаан Банк',
        'portfolio_khan_bank_desc': 'Банкны салбарын цэвэрлэгээ',
        'portfolio_government_palace': 'Засгийн газрын ордон',
        'portfolio_government_palace_desc': 'Улсын байгууллагын тусгай цэвэрлэгээ',
        'portfolio_sukhbaatar_square': 'Сүхбаатарын талбай',
        'portfolio_sukhbaatar_square_desc': 'Нийтийн талбайн цэвэрлэгээ',
        'portfolio_ushkin_center': 'Ушкин Төв',
        'portfolio_ushkin_center_desc': 'Худалдааны төвийн цэвэрлэгээ',
        'portfolio_steppe_agro': 'Степпе Агро',
        'portfolio_steppe_agro_desc': 'Үйлдвэрийн байрны цэвэрлэгээ',
        'portfolio_metro_city': 'Метро Сити',
        'portfolio_metro_city_desc': 'Орон сууцны комплексийн үйлчилгээ',
        'portfolio_golden_palace': 'Алтан Ордон',
        'portfolio_golden_palace_desc': 'Олон тоотой байрны цэвэрлэгээ',
        'portfolio_blue_sky': 'Блю Скай Тауэр',
        'portfolio_blue_sky_desc': 'Өндөр өргөдөлт барилгын цэвэрлэгээ',
        'portfolio_silver_gate': 'Силвер Гейт',
        'portfolio_silver_gate_desc': 'Хаалганы цэвэрлэгээ үйлчилгээ',
        'portfolio_green_park': 'Грин Парк',
        'portfolio_green_park_desc': 'Ногоон байшингийн цэвэрлэгээ',
        'portfolio_red_star': 'Ред Стар',
        'portfolio_red_star_desc': 'Торхны байрны цэвэрлэгээ',
        'portfolio_white_house': 'Уайт Хаус',
        'portfolio_white_house_desc': 'Цагаан ордны цэвэрлэгээ',
        'portfolio_black_dragon': 'Блэк Драгон',
        'portfolio_black_dragon_desc': 'Ресторан барилгын цэвэрлэгээ',
        'portfolio_purple_moon': 'Пурпл Мүүн',
        'portfolio_purple_moon_desc': 'Сайхан дурлалын газрын цэвэрлэгээ',
        'portfolio_category_residential': 'Айл гэр',
        'portfolio_category_construction': 'Барилгын дараах',
        'portfolio_category_window': 'Цонх, Фасад',
        
        // Calculator/Order Section
        'order_title': 'Захиалга',
        'order_service_label': 'Үйлчилгээний төрөл сонгох:',
        'order_residential': 'Айл гэр',
        'order_construction': 'Барилгын дараах',
        'order_office': 'Оффис',
        'order_carpet': 'Хивс',
        'order_sofa': 'Буйдан',
        'order_planned': 'Төлөвлөгөөт',
        'order_area_label': 'Талбайн хэмжээ (м²)',
        'order_total_price': 'Нийт үнэ:',
        'order_button': 'ЗАХИАЛГА ӨГӨХ',
        'order_price_list': 'Үнийн жагсаалт',
        'order_price_note': 'Үнийн санал',
        
        // Order Modal
        'modal_title': 'Захиалгын мэдээлэл',
        'modal_name': 'Таны нэр',
        'modal_name_placeholder': 'Нэрээ бичнэ үү',
        'modal_phone': 'Утасны дугаар',
        'modal_phone_placeholder': '9911xxxx',
        'modal_email': 'И-мэйл хаяг (заавал биш)',
        'modal_email_placeholder': 'email@example.com',
        'modal_location': 'Хаяг байршил',
        'modal_location_placeholder': 'Дүүрэг, хороо, байр...',
        'modal_notes': 'Нэмэлт мэдээлэл (заавал биш)',
        'modal_notes_placeholder': 'Тэмдэглэл, тусгай хүсэлт...',
        'modal_date': 'Хүсэж буй огноо (заавал биш)',
        'modal_date_note': 'Хэрэв огноо сонгохгүй бол бид тантай холбогдож тодруулах болно',
        'modal_service': 'Сонгосон үйлчилгээ',
        'modal_size': 'Хэмжээ/Тоо',
        'modal_total': 'Нийт дүн',
        'modal_confirm': 'ЗАХИАЛГА БАТАЛГААЖУУЛАХ',
        
        // Contact Footer
        'contact_title': 'Холбоо барих',
        'contact_address': 'Улаанбаатар хот, Сүхбаатар дүүрэг, М оффис, 107 тоот',
        'contact_phone': '+976 7277 1177',
        'contact_email': 'info@goecleaning.com',
        'contact_facebook': 'Facebook',
        'contact_instagram': 'Instagram',
        
        // Messages
        'msg_area_required': 'Талбайн хэмжээ эсвэл тоо ширхэгээ оруулна уу.',
        'msg_order_success': 'Захиалга амжилттай хүлээн авлаа!',
        'msg_sending': 'Илгэж байна...',
        
        // Language names
        'lang_mongolian': 'Монгол',
        'lang_chinese': 'Хятад',
        'lang_english': 'English',
        
        // Portfolio page specific
        'portfolio_subtitle': 'Мэргэжлийн цэвэрлэгээ үйлчилгээний бидний гүйцэтгэсэн төсөлүүд',
        'portfolio_filter_all': 'Бүгд',
        'portfolio_filter_construction': 'Барилгын дараах',
        'portfolio_filter_office': 'Оффис',
        'portfolio_filter_residential': 'Айл гэр',
        'portfolio_filter_window': 'Цонх, Фасад',
        
        // Admin Panel
        'admin_title': 'GOE Cleaning - Админ хэсэг',
        'admin_subtitle': 'Захиалгуудыг удирдах, статистик харах, экспорт хийх',
        'admin_total_orders': 'Нийт захиалга',
        'admin_pending_orders': 'Хүлээгдэж буй',
        'admin_completed_orders': 'Дууссан',
        'admin_total_revenue': 'Нийт орлого',
        'admin_orders_table': 'Захиалгууд',
        'admin_table_id': 'ID',
        'admin_table_name': 'Нэр',
        'admin_table_phone': 'Утас',
        'admin_table_service': 'Үйлчилгээ',
        'admin_table_size': 'Хэмжээ',
        'admin_table_price': 'Үнэ',
        'admin_table_date': 'Огноо',
        'admin_table_status': 'Төлөв',
        'admin_table_actions': 'Үйлдэл',
        'admin_status_pending': 'Хүлээгдэж буй',
        'admin_status_completed': 'Дууссан',
        'admin_button_complete': 'Дууссан',
        'admin_button_delete': 'Устгах',
        'admin_button_export': 'Экспорт',
        'admin_search_placeholder': 'Хайх...',
        'admin_filter_all': 'Бүгд',
        'admin_filter_pending': 'Хүлээгдэж буй',
        'admin_filter_completed': 'Дууссан',
        'admin_no_orders': 'Захиалга байхгүй байна',
        'admin_confirm_delete': 'Та энэ захиалгыг устгахдаа итгэлтэй байна уу?',
        'admin_order_updated': 'Захиалга амжилттай шинэчлэгдлээ',
        'admin_order_deleted': 'Захиалга амжилттай устгагдлаа'
    },
    
    zh: {
        // Navigation
        'nav_home': '首页',
        'nav_about': '关于我们',
        'nav_services': '服务',
        'nav_portfolio': '我们的工作',
        'nav_order': '下单',
        'nav_contact': '联系我们',
        'nav_admin': '管理',
        
        // Hero Section
        'hero_title': 'Goe Cleaning <span class="accent">LLC</span>',
        'hero_subtitle': '从2025年至今，我们与30多家知名机构合作。为什么下一个不能是您？',
        'hero_cta': '立即下单',
        'hero_bottom_text': '期待与您合作。',
        
        // About Section
        'about_title': '关于我们',
        'about_quality_title': '质量保证',
        'about_quality_desc': '遵循ISO 41001:2018标准工作，完全保险。',
        'about_team_title': '专业团队',
        'about_team_desc': '在韩国培训的专业人员，拥有5-10年经验。',
        'about_eco_title': '环保技术',
        'about_eco_desc1': '纳米技术 - 四色编码毛巾',
        'about_eco_desc2': 'HEPA过滤器 - 对人体无害的环保物质。',
        
        // Services Section
        'services_title': '服务',
        'service_construction_title': '建筑后清洁',
        'service_construction_desc': '建筑后清洁是完全清除建筑施工过程中产生的灰尘、污垢和废弃物，使环境清洁、安全、可使用的综合服务。我们的专业团队按照标准高质量执行。',
        'service_office_title': '办公室',
        'service_office_desc': '办公室清洁对确保工作环境的舒适和卫生、提高员工生产力起着重要作用。我们经验丰富的团队将专业清洁所有办公空间，创造清洁整洁的工作环境。',
        'service_residential_title': '住宅',
        'service_residential_desc': '为了为您家庭创造健康舒适的生活环境，我们高质量执行住宅清洁。我们注重节省您的时间，创造清洁舒适的环境。',
        'service_window_title': '窗户、外墙',
        'service_window_desc': '我们使用高空作业专业设备和安全作业标准执行窗户和外墙清洁，恢复建筑的美观。',
        
        // Portfolio Section
        'portfolio_title': '我们的工作',
        'portfolio_mongol_bank': '蒙古银行总部办公室',
        'portfolio_mongol_bank_desc': '乌兰巴托市中心银行总部办公室全面清洁',
        'portfolio_category_office': '办公室',
        'portfolio_mongol_tower': '蒙古塔',
        'portfolio_mongol_tower_desc': '高层住宅楼群清洁',
        'portfolio_shangri_la': '香格里拉酒店',
        'portfolio_shangri_la_desc': '五星级酒店运营清洁',
        'portfolio_central_tower': '中央塔办公楼',
        'portfolio_central_tower_desc': '中央商务区办公楼清洁',
        'portfolio_ub_palace': '乌兰巴托宫',
        'portfolio_ub_palace_desc': '住宅楼全面清洁',
        'portfolio_blue_monster': '蓝怪物餐厅',
        'portfolio_blue_monster_desc': '餐厅内部环境清洁',
        'portfolio_stock_exchange': '证券交易所',
        'portfolio_stock_exchange_desc': '金融机构清洁',
        'portfolio_national_university': '国立大学',
        'portfolio_national_university_desc': '大学教学楼清洁',
        'portfolio_khan_bank': '汗银行',
        'portfolio_khan_bank_desc': '银行分行清洁',
        'portfolio_government_palace': '政府宫',
        'portfolio_government_palace_desc': '国家机构特殊清洁',
        'portfolio_sukhbaatar_square': '苏赫巴托广场',
        'portfolio_sukhbaatar_square_desc': '公共广场清洁',
        'portfolio_ushkin_center': '乌什金中心',
        'portfolio_ushkin_center_desc': '购物中心清洁',
        'portfolio_steppe_agro': '草原农业',
        'portfolio_steppe_agro_desc': '工业厂房清洁',
        'portfolio_metro_city': '地铁城',
        'portfolio_metro_city_desc': '住宅楼群服务',
        'portfolio_golden_palace': '黄金宫',
        'portfolio_golden_palace_desc': '多户住宅楼清洁',
        'portfolio_blue_sky': '蓝天塔',
        'portfolio_blue_sky_desc': '高层建筑清洁',
        'portfolio_silver_gate': '银门',
        'portfolio_silver_gate_desc': '门清洁服务',
        'portfolio_green_park': '绿色公园',
        'portfolio_green_park_desc': '绿色建筑清洁',
        'portfolio_red_star': '红星',
        'portfolio_red_star_desc': '蒙古包建筑清洁',
        'portfolio_white_house': '白宫',
        'portfolio_white_house_desc': '白色宫殿清洁',
        'portfolio_black_dragon': '黑龙',
        'portfolio_black_dragon_desc': '餐厅建筑清洁',
        'portfolio_purple_moon': '紫月',
        'portfolio_purple_moon_desc': '爱情场所清洁',
        'portfolio_category_residential': '住宅',
        'portfolio_category_construction': '建筑后',
        'portfolio_category_window': '窗户、外墙',
        
        // Calculator/Order Section
        'order_title': '下单',
        'order_service_label': '选择服务类型：',
        'order_residential': '住宅',
        'order_construction': '建筑后',
        'order_office': '办公室',
        'order_carpet': '地毯',
        'order_sofa': '沙发',
        'order_planned': '计划',
        'order_area_label': '面积（平方米）',
        'order_total_price': '总价：',
        'order_button': '下单',
        'order_price_list': '价格表',
        'order_price_note': '报价',
        
        // Order Modal
        'modal_title': '订单信息',
        'modal_name': '您的姓名',
        'modal_name_placeholder': '请输入您的姓名',
        'modal_phone': '电话号码',
        'modal_phone_placeholder': '9911xxxx',
        'modal_email': '电子邮箱（可选）',
        'modal_email_placeholder': 'email@example.com',
        'modal_location': '地址位置',
        'modal_location_placeholder': '区、社区、建筑...',
        'modal_notes': '附加信息（可选）',
        'modal_notes_placeholder': '备注、特殊要求...',
        'modal_date': '期望日期（可选）',
        'modal_date_note': '如果不选择日期，我们将与您联系确认',
        'modal_service': '选择的服务',
        'modal_size': '面积/数量',
        'modal_total': '总金额',
        'modal_confirm': '确认订单',
        
        // Contact Footer
        'contact_title': '联系我们',
        'contact_address': '乌兰巴托市，苏赫巴托尔区，M办公室，107室',
        'contact_phone': '+976 7277 1177',
        'contact_email': 'info@goecleaning.com',
        'contact_facebook': 'Facebook',
        'contact_instagram': 'Instagram',
        
        // Messages
        'msg_area_required': '请输入面积或数量。',
        'msg_order_success': '订单成功接收！',
        'msg_sending': '发送中...',
        
        // Language names
        'lang_mongolian': 'Монгол',
        'lang_chinese': '中文',
        'lang_english': 'English',
        
        // Portfolio page specific
        'portfolio_subtitle': '专业清洁服务的我们完成的项目',
        'portfolio_filter_all': '全部',
        'portfolio_filter_construction': '建筑后',
        'portfolio_filter_office': '办公室',
        'portfolio_filter_residential': '住宅',
        'portfolio_filter_window': '窗户、外墙',
        
        // Admin Panel
        'admin_title': 'GOE Cleaning - 管理面板',
        'admin_subtitle': '管理订单、查看统计、导出数据',
        'admin_total_orders': '总订单',
        'admin_pending_orders': '待处理',
        'admin_completed_orders': '已完成',
        'admin_total_revenue': '总收入',
        'admin_orders_table': '订单',
        'admin_table_id': 'ID',
        'admin_table_name': '姓名',
        'admin_table_phone': '电话',
        'admin_table_service': '服务',
        'admin_table_size': '面积',
        'admin_table_price': '价格',
        'admin_table_date': '日期',
        'admin_table_status': '状态',
        'admin_table_actions': '操作',
        'admin_status_pending': '待处理',
        'admin_status_completed': '已完成',
        'admin_button_complete': '完成',
        'admin_button_delete': '删除',
        'admin_button_export': '导出',
        'admin_search_placeholder': '搜索...',
        'admin_filter_all': '全部',
        'admin_filter_pending': '待处理',
        'admin_filter_completed': '已完成',
        'admin_no_orders': '暂无订单',
        'admin_confirm_delete': '您确定要删除此订单吗？',
        'admin_order_updated': '订单更新成功',
        'admin_order_deleted': '订单删除成功'
    },
    
    en: {
        // Navigation
        'nav_home': 'Home',
        'nav_about': 'About Us',
        'nav_services': 'Services',
        'nav_portfolio': 'Our Work',
        'nav_order': 'Order',
        'nav_contact': 'Contact',
        'nav_admin': 'Admin',
        
        // Hero Section
        'hero_title': 'Goe Cleaning <span class="accent">LLC</span>',
        'hero_subtitle': 'From 2025 to present, we have been working with over 30 reputable organizations. Why can\'t you be the next?',
        'hero_cta': 'Order Now',
        'hero_bottom_text': 'Pleasure to work with you.',
        
        // About Section
        'about_title': 'About Us',
        'about_quality_title': 'Quality Assurance',
        'about_quality_desc': 'Working according to ISO 41001:2018 standards and fully insured.',
        'about_team_title': 'Professional Team',
        'about_team_desc': 'Professionals trained in South Korea with 5-10 years of experience.',
        'about_eco_title': 'Eco Technology',
        'about_eco_desc1': 'Nano technology - 4-color coded towels',
        'about_eco_desc2': 'HEPA filters - eco-friendly substances harmless to humans.',
        
        // Services Section
        'services_title': 'Services',
        'service_construction_title': 'Post-Construction',
        'service_construction_desc': 'Post-construction cleaning is a comprehensive service that completely removes dust, dirt, and waste generated during construction work, making the environment clean, safe, and ready for use. Our professional team performs quality work according to standards.',
        'service_office_title': 'Office',
        'service_office_desc': 'Office cleaning plays an important role in ensuring workplace comfort and hygiene, and increasing employee productivity. Our experienced team professionally cleans all office spaces, creating a clean and tidy work environment.',
        'service_residential_title': 'Residential',
        'service_residential_desc': 'We perform residential cleaning at high quality to create a healthy and comfortable living environment for your family. We focus on saving your time and creating a clean, comfortable environment.',
        'service_window_title': 'Windows, Facade',
        'service_window_desc': 'We perform window and facade cleaning using high-altitude work professional equipment and safety operation standards, restoring the building\'s aesthetic appearance.',
        
        // Portfolio Section
        'portfolio_title': 'Our Work',
        'portfolio_mongol_bank': 'Bank of Mongolia Head Office',
        'portfolio_mongol_bank_desc': 'Complete cleaning of Ulaanbaatar central bank head office',
        'portfolio_category_office': 'Office',
        'portfolio_mongol_tower': 'Mongol Tower',
        'portfolio_mongol_tower_desc': 'High-rise residential complex cleaning',
        'portfolio_shangri_la': 'Shangri-La Hotel',
        'portfolio_shangri_la_desc': '5-star hotel operational cleaning',
        'portfolio_central_tower': 'Central Tower Office',
        'portfolio_central_tower_desc': 'Central business district office cleaning',
        'portfolio_ub_palace': 'UB Palace',
        'portfolio_ub_palace_desc': 'Residential building complete cleaning',
        'portfolio_blue_monster': 'Blue Monster Restaurant',
        'portfolio_blue_monster_desc': 'Restaurant interior environment cleaning',
        'portfolio_stock_exchange': 'Stock Exchange',
        'portfolio_stock_exchange_desc': 'Financial institution cleaning',
        'portfolio_national_university': 'National University',
        'portfolio_national_university_desc': 'University building cleaning',
        'portfolio_khan_bank': 'Khan Bank',
        'portfolio_khan_bank_desc': 'Bank branch cleaning',
        'portfolio_government_palace': 'Government Palace',
        'portfolio_government_palace_desc': 'State institution special cleaning',
        'portfolio_sukhbaatar_square': 'Sukhbaatar Square',
        'portfolio_sukhbaatar_square_desc': 'Public square cleaning',
        'portfolio_ushkin_center': 'Ushkin Center',
        'portfolio_ushkin_center_desc': 'Shopping center cleaning',
        'portfolio_steppe_agro': 'Steppe Agro',
        'portfolio_steppe_agro_desc': 'Industrial factory cleaning',
        'portfolio_metro_city': 'Metro City',
        'portfolio_metro_city_desc': 'Residential complex services',
        'portfolio_golden_palace': 'Golden Palace',
        'portfolio_golden_palace_desc': 'Multi-unit residential building cleaning',
        'portfolio_blue_sky': 'Blue Sky Tower',
        'portfolio_blue_sky_desc': 'High-rise building cleaning',
        'portfolio_silver_gate': 'Silver Gate',
        'portfolio_silver_gate_desc': 'Door cleaning service',
        'portfolio_green_park': 'Green Park',
        'portfolio_green_park_desc': 'Green building cleaning',
        'portfolio_red_star': 'Red Star',
        'portfolio_red_star_desc': 'Ger building cleaning',
        'portfolio_white_house': 'White House',
        'portfolio_white_house_desc': 'White palace cleaning',
        'portfolio_black_dragon': 'Black Dragon',
        'portfolio_black_dragon_desc': 'Restaurant building cleaning',
        'portfolio_purple_moon': 'Purple Moon',
        'portfolio_purple_moon_desc': 'Romantic venue cleaning',
        'portfolio_category_residential': 'Residential',
        'portfolio_category_construction': 'Post-Construction',
        'portfolio_category_window': 'Windows, Facade',
        
        // Calculator/Order Section
        'order_title': 'Order',
        'order_service_label': 'Select service type:',
        'order_residential': 'Residential',
        'order_construction': 'Post-Construction',
        'order_office': 'Office',
        'order_carpet': 'Carpet',
        'order_sofa': 'Sofa',
        'order_planned': 'Planned',
        'order_area_label': 'Area size (m²)',
        'order_total_price': 'Total Price:',
        'order_button': 'ORDER NOW',
        'order_price_list': 'Price List',
        'order_price_note': 'Price Quote',
        
        // Order Modal
        'modal_title': 'Order Information',
        'modal_name': 'Your Name',
        'modal_name_placeholder': 'Enter your name',
        'modal_phone': 'Phone Number',
        'modal_phone_placeholder': '9911xxxx',
        'modal_email': 'Email Address (Optional)',
        'modal_email_placeholder': 'email@example.com',
        'modal_location': 'Address Location',
        'modal_location_placeholder': 'District, community, building...',
        'modal_notes': 'Additional Information (Optional)',
        'modal_notes_placeholder': 'Notes, special requests...',
        'modal_date': 'Preferred Date (Optional)',
        'modal_date_note': 'If no date is selected, we will contact you to confirm',
        'modal_service': 'Selected Service',
        'modal_size': 'Area/Quantity',
        'modal_total': 'Total Amount',
        'modal_confirm': 'CONFIRM ORDER',
        
        // Contact Footer
        'contact_title': 'Contact Us',
        'contact_address': 'Ulaanbaatar city, Sukhbaatar district, M Office, Room 107',
        'contact_phone': '+976 7277 1177',
        'contact_email': 'info@goecleaning.com',
        'contact_facebook': 'Facebook',
        'contact_instagram': 'Instagram',
        
        // Messages
        'msg_area_required': 'Please enter area or quantity.',
        'msg_order_success': 'Order successfully received!',
        'msg_sending': 'Sending...',
        
        // Language names
        'lang_mongolian': 'Монгол',
        'lang_chinese': '中文',
        'lang_english': 'English',
        
        // Portfolio page specific
        'portfolio_subtitle': 'Professional cleaning service projects we have completed',
        'portfolio_filter_all': 'All',
        'portfolio_filter_construction': 'Post-Construction',
        'portfolio_filter_office': 'Office',
        'portfolio_filter_residential': 'Residential',
        'portfolio_filter_window': 'Windows, Facade',
        
        // Admin Panel
        'admin_title': 'GOE Cleaning - Admin Panel',
        'admin_subtitle': 'Manage orders, view statistics, export data',
        'admin_total_orders': 'Total Orders',
        'admin_pending_orders': 'Pending',
        'admin_completed_orders': 'Completed',
        'admin_total_revenue': 'Total Revenue',
        'admin_orders_table': 'Orders',
        'admin_table_id': 'ID',
        'admin_table_name': 'Name',
        'admin_table_phone': 'Phone',
        'admin_table_service': 'Service',
        'admin_table_size': 'Size',
        'admin_table_price': 'Price',
        'admin_table_date': 'Date',
        'admin_table_status': 'Status',
        'admin_table_actions': 'Actions',
        'admin_status_pending': 'Pending',
        'admin_status_completed': 'Completed',
        'admin_button_complete': 'Complete',
        'admin_button_delete': 'Delete',
        'admin_button_export': 'Export',
        'admin_search_placeholder': 'Search...',
        'admin_filter_all': 'All',
        'admin_filter_pending': 'Pending',
        'admin_filter_completed': 'Completed',
        'admin_no_orders': 'No orders found',
        'admin_confirm_delete': 'Are you sure you want to delete this order?',
        'admin_order_updated': 'Order updated successfully',
        'admin_order_deleted': 'Order deleted successfully'
    }
};

// Language switching functionality
let currentLanguage = localStorage.getItem('goeLanguage') || 'mn';

function switchLanguage(lang) {
    if (!translations[lang]) return;
    
    currentLanguage = lang;
    localStorage.setItem('goeLanguage', lang);
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // Update language switcher active state
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.getAttribute('data-lang') === lang) {
            option.classList.add('active');
        }
    });
    
    // Update current language display
    const currentLangOption = document.querySelector(`.lang-option[data-lang="${lang}"]`);
    if (currentLangOption) {
        const flag = currentLangOption.querySelector('.lang-flag').textContent;
        const name = currentLangOption.querySelector('[data-translate="lang_mongolian"], [data-translate="lang_chinese"], [data-translate="lang_english"]').textContent;
        
        const currentFlag = document.querySelector('.lang-current .lang-flag');
        const currentName = document.querySelector('.lang-current .lang-name');
        if (currentFlag) currentFlag.textContent = flag;
        if (currentName) currentName.textContent = name;
    }
    
    // Re-initialize Lucide icons after language change
    if (typeof lucide !== 'undefined') {
        setTimeout(() => lucide.createIcons(), 100);
    }
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    switchLanguage(currentLanguage);
});
