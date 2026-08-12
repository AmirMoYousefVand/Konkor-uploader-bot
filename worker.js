// -----------------------------------------------------------
// 🌟 Parto Konkur Bot - Ultimate Edition
// -----------------------------------------------------------

// 👑 سوپر ادمین‌ها (دسترسی کامل و مدیریت سایر ادمین‌ها)
// SUPER_ADMINS are now fetched from environment variables in checkAdmin function

const DATA = {
    years: ["1405", "1404"],
    exam_years: ["1405", "1404", "1403", "1402", "1401", "1400"],
    fields: {
        "tj": "🧪 تجربی", "rz": "📐 ریاضی", "en": "📖 انسانی", 
        "fr": "🎓 فرهنگیان", "om": "📚 عمومی"
    },
    subjects: {
        "tj": ["زیست", "شیمی", "ریاضی", "فیزیک", "زمین‌شناسی"],
        "rz": ["حسابان", "هندسه", "گسسته", "فیزیک", "شیمی", "ریاضی"],
        "en": ["ریاضی و آمار", "فنون", "جامعه‌شناسی", "روان‌شناسی", "عربی", "تاریخ و جغرافیا", "فلسفه و منطق", "اقتصاد"],
        "fr": ["تعلیم و تربیت اسلامی", "هوش و استعداد معلمی"],
        "om": ["فارسی", "دینی", "زبان", "عربی", "سلامت و بهداشت"]
    },
    publishers: {
        "tj": ["🟢 خیلی سبز", "🟡 مهر و ماه", "🔵 گاج"],
        "rz": ["🟢 خیلی سبز", "🟡 مهر و ماه", "🔵 گاج"],
        "en": ["🟢 خیلی سبز", "🟡 مهر و ماه", "🔵 گاج", "🟠 مشاوران"],
        "fr": ["🟢 خیلی سبز", "🟡 مهر و ماه", "🔵 گاج"],
        "om": ["🟢 خیلی سبز", "🟡 مهر و ماه", "🔵 گاج"]
    },
    book_types: {
        "regular": ["📘 جامع", "📗 پایه دهم", "📙 پایه یازدهم", "📒 موضوعی", "📔 شب امتحان", "🎯 تستی", "📄 نهایی"],
        "om": ["📙 پایه یازدهم", "📕 پایه دوازدهم", "📔 شب امتحان"]
    },
    teachers: {
        "tj": {
            "زیست": ["حنیف عظیمی", "فرهمند نیا"],
            "فیزیک": ["شجاعی", "قضاتی", "یحیوی"],
            "شیمی": ["هادیان فرد", "فراهانی", "بابایی"],
            "ریاضی": ["کرمی", "حیدری", "ملاک پور"],
            "زمین‌شناسی": ["هاشمی", "همدانی"]
        },
        "rz": {
            "حسابان": ["حیدری", "کرمی", "رفعتی"], "هندسه": ["عمید", "انصاری"], "گسسته": ["جلالی", "محمد پور", "کرمی"],
            "ریاضی": ["کرمی", "حیدری", "ملاک پور"], "فیزیک": ["شجاعی", "قضاتی", "یحیوی"], "شیمی": ["هادیان فرد", "فراهانی", "بابایی"]
        },
        "en": {
            "فنون": ["عطری", "یکتا", "بدیع", "قاضی", "جعفری"], "ریاضی و آمار": ["کرمی", "حیدری", "محمدزاده"],
            "عربی": ["فلاح", "واعظی"], "جامعه‌شناسی": ["مختاری", "طالب"], "روان‌شناسی": ["خاکساری", "تربتی", "بهشتی"],
            "اقتصاد": ["خاکساری", "گلاب"], "فلسفه و منطق": ["جواهری", "آخوندی", "فروغی"], "تاریخ و جغرافیا": ["رضایی مهر"]
        },
        "fr": {
            "تعلیم و تربیت اسلامی": ["فکری", "کریمی"], "هوش و استعداد معلمی": ["جلالی", "موذنی پور"]
        },
        "om": {
            "زبان": ["قیومی", "قریشی"], "عربی": ["فلاح", "واعظی"], "فارسی": ["عطری", "یکتا", "جعفری"],
            "دینی": ["کریمی", "فکری", "محسنی کبیر"] 
        }
    },
    courses: {
        "regular": ["📚 سالیانه", "🎯 کاموا", "📝 نکته تست (نیترو)", "🔥 همایش و جمع‌بندی"],
        "other": ["📚 سالیانه", "📚 دوره‌های دیگر", "🔥 همایش و جمع‌بندی"]
    }
};

const CATEGORIES = {
    "book": "کتاب 📚", "video": "فیلم 🎥", "note": "جزوه 📄", "exam": "آزمون 📝"
};

const STEP_NAMES = {
    'year': 'سال 📅', 'field': 'رشته 📚', 'subject': 'درس 📖',
    'publisher': 'ناشر 🏢', 'type': 'نوع 📄', 'teacher': 'استاد 👨‍🏫',
    'course': 'دوره 🎓', 'inst': 'موسسه 🏢', 'month': 'نوبت آزمون 📅'
};

const PERMISSIONS = [
    { id: "add_book", name: "📚 مدیریت کتاب" },
    { id: "add_video", name: "🎥 مدیریت فیلم" },
    { id: "add_note", name: "📄 مدیریت جزوه" },
    { id: "add_exam", name: "📝 مدیریت آزمون" },
    { id: "send_msg", name: "📢 پیام همگانی" }, 
    { id: "manage_channels", name: "⚙️ مدیریت کانال‌ها" }
];

export default {
    async fetch(request, env, ctx) {
        if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
        const url = new URL(request.url);
        if (url.pathname !== `/${env.BOT_TOKEN}`) return new Response('Not Found', { status: 404 });

        try {
            const update = await request.json();
            ctx.waitUntil(handleUpdate(update, env));
            return new Response('OK', { status: 200 });
        } catch (err) {
            console.error("Critical Worker Error:", err);
            return new Response('Error', { status: 200 });
        }
    }
};

async function telegramApi(method, body, env) {
    try {
        const response = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const result = await response.json();
        if (!result.ok) console.error(`Telegram API Error (${method}):`, result);
        return result;
    } catch (e) {
        console.error(`Fetch error in telegramApi (${method}):`, e);
        return { ok: false };
    }
}

async function logDailyStat(type, env) {
    const today = new Date().toISOString().split('T')[0];
    try {
        if (type === 'user') {
            await env.DB.prepare(`INSERT INTO daily_stats (date, new_users, views) VALUES (?, 1, 0) ON CONFLICT(date) DO UPDATE SET new_users = new_users + 1`).bind(today).run();
        } else if (type === 'view') {
            await env.DB.prepare(`INSERT INTO daily_stats (date, new_users, views) VALUES (?, 0, 1) ON CONFLICT(date) DO UPDATE SET views = views + 1`).bind(today).run();
        }
    } catch (e) { console.error("Stat Error", e); }
}

async function getMainMenuKeyboard(env) {
    // دریافت لینک پشتیبانی از تنظیمات دیتابیس (با قابلیت ویرایش از پنل)
    const supportLink = await getSetting('support_link', env) || "https://t.me/parto_konkoour";
    return {
        inline_keyboard: [
            [ { text: "📚 کتاب", callback_data: "m_book" }, { text: "🎥 فیلم", callback_data: "m_video" } ],
            [ { text: "📄 جزوه", callback_data: "m_note" }, { text: "📝 آزمون", callback_data: "m_exam" } ],
            [ { text: "🔍 جستجوی هوشمند", callback_data: "cmd_search" }, { text: "⭐ علاقه‌مندی‌ها", callback_data: "cmd_favs" } ],
            [ { text: "👨‍🏫 پشتیبانی و رزرو مشاوره", url: supportLink } ]
        ]
    };
}

function getNavBtn(role) {
    if(role === 'a') return [{ text: "🔙 لغو و بازگشت به پنل", callback_data: "a_cancel" }];
    return [{ text: "🏠 بازگشت به منوی اصلی", callback_data: "cmd_home" }];
}

async function getAdminMenu(isSuper, perms) {
    let kb = [];
    if (isSuper || perms.includes('add_book')) kb.push([{ text: "📚 کتاب جدید", callback_data: "a_add_book" }, { text: "🎥 فیلم جدید", callback_data: "a_add_video" }]);
    if (isSuper || perms.includes('add_note')) kb.push([{ text: "📄 جزوه جدید", callback_data: "a_add_note" }, { text: "📝 آزمون جدید", callback_data: "a_add_exam" }]);
    
    kb.push([{ text: "🗂 مدیریت و ویرایش فایل‌ها", callback_data: "a_manage_files" }]);
    
    if (isSuper || perms.includes('send_msg')) kb.push([{ text: "📢 پیام همگانی", callback_data: "a_broadcast" }]);
    if (isSuper || perms.includes('manage_channels')) {
        kb.push([{ text: "⚙️ مدیریت کانال‌ها", callback_data: "a_channels" }]);
        // امکان تغییر لینک پشتیبانی توسط سوپر ادمین یا کسی که مدیریت کانال را دارد
        kb.push([{ text: "👨‍🏫 تنظیم لینک پشتیبانی", callback_data: "a_support_link" }]);
    }
    
    if (isSuper) {
        kb.push([{ text: "👮‍♂️ دسترسی ادمین‌ها", callback_data: "a_admins" }, { text: "📊 آمار زنده", callback_data: "a_stats" }]);
    }
    kb.push([{ text: "❌ بستن پنل مدیریت", callback_data: "cmd_home" }]);
    return { inline_keyboard: kb };
}

async function handleUpdate(update, env) {
    if (update.message) await handleMessage(update.message, env);
    else if (update.callback_query) await handleCallbackQuery(update.callback_query, env);
}

async function handleMessage(message, env) {
    const chatId = message.chat.id;
    const text = message.text || '';
    const userId = message.from.id;

    const { isSuper, isAdmin, perms } = await checkAdmin(userId, env);

    try {
        const res = await env.DB.prepare(`INSERT INTO users (user_id, username, first_name, last_name) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET username=excluded.username`).bind(userId, message.from.username || '', message.from.first_name || '', message.from.last_name || '').run();
        if (res.meta.changes > 0) await logDailyStat('user', env);
    } catch (e) {}

    const session = await getSession(userId, env);

    if (text === '/start') {
        await setSession(userId, 'IDLE', {}, env);
        const isMember = await checkChannelMembership(userId, env);
        if (!isMember) return sendJoinPrompt(chatId, env);
        return telegramApi('sendMessage', { 
            chat_id: chatId, 
            text: `🌟 سلام ${message.from.first_name || 'دانش‌آموز'} عزیز!\nبه پلتفرم جامع آموزشی پرتو کنکور خوش آمدید.\n\nلطفاً بخش مورد نظر را از منوی زیر انتخاب کنید:`, 
            reply_markup: await getMainMenuKeyboard(env) 
        }, env);
    }

    if (text === '/admin') {
        await setSession(userId, 'IDLE', {}, env);
        if (isSuper || isAdmin) {
            return telegramApi('sendMessage', { chat_id: chatId, text: "👑 به پنل مدیریت پیشرفته پرتو کنکور خوش آمدید:\nجهت مدیریت محتوا از گزینه‌های زیر استفاده کنید:", reply_markup: await getAdminMenu(isSuper, perms) }, env);
        } else {
            return telegramApi('sendMessage', { chat_id: chatId, text: "⛔ شما اجازه دسترسی به این بخش را ندارید." }, env);
        }
    }

    if (text === '/cancel' || text === 'لغو') {
        await setSession(userId, 'IDLE', {}, env);
        const kb = (isAdmin || isSuper) ? await getAdminMenu(isSuper, perms) : await getMainMenuKeyboard(env);
        return telegramApi('sendMessage', { chat_id: chatId, text: "❌ عملیات لغو شد.", reply_markup: kb }, env);
    }

    if (isAdmin || isSuper) {
        switch (session.state) {
            case 'WAITING_FILE_NAME':
                if (!text) return telegramApi('sendMessage', { chat_id: chatId, text: "⚠️ لطفاً یک نام نمایشی متنی وارد کنید." }, env);
                let sDataName = session.data;
                sDataName.fileName = text; 
                await setSession(userId, 'WAITING_FILE', sDataName, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: `📥 نام نمایشی **"${text}"** ثبت شد.\n\nاکنون **فایل اصلی (PDF، ویدیو یا عکس)** را ارسال کنید تا در همین دسته‌بندی ذخیره شود:`, parse_mode: 'Markdown', reply_markup: { inline_keyboard: [getNavBtn('a')] } }, env);

            case 'WAITING_FILE':
                let fileId = null, fileType = null;
                if (message.document) { fileId = message.document.file_id; fileType = 'document'; }
                else if (message.video) { fileId = message.video.file_id; fileType = 'video'; }
                else if (message.photo) { fileId = message.photo[message.photo.length - 1].file_id; fileType = 'photo'; }
                
                if (!fileId) return telegramApi('sendMessage', { chat_id: chatId, text: "⚠️ لطفاً یک فایل معتبر ارسال کنید." }, env);
                
                const sData = session.data;
                const pathStr = JSON.stringify(sData.path);
                const customFileName = sData.fileName || 'بدون نام';

                await env.DB.prepare(`INSERT INTO files (file_id, file_type, category, path_data, description) VALUES (?, ?, ?, ?, ?)`).bind(fileId, fileType, sData.cat, pathStr, customFileName).run();
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: `✅ فایل **${customFileName}** با موفقیت ثبت شد و هم‌اکنون در دسترس است.`, parse_mode: 'Markdown', reply_markup: await getAdminMenu(isSuper, perms) }, env);

            case 'WAITING_SEARCH_ADMIN':
                await handleAdminFileSearch(chatId, userId, text, 0, env);
                await setSession(userId, 'IDLE', {}, env);
                return;
                
            case 'WAITING_EDIT_CAPTION':
                await env.DB.prepare(`UPDATE files SET description = ? WHERE id = ?`).bind(text, session.data.id).run();
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "✅ نام نمایشی فایل با موفقیت ویرایش شد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);

            case 'WAITING_EDIT_FILE':
                let nFId = null, nFTy = null;
                if (message.document) { nFId = message.document.file_id; nFTy = 'document'; }
                else if (message.video) { nFId = message.video.file_id; nFTy = 'video'; }
                if(!nFId) return telegramApi('sendMessage', { chat_id: chatId, text: "⚠️ فایل نامعتبر." }, env);
                await env.DB.prepare(`UPDATE files SET file_id = ?, file_type = ? WHERE id = ?`).bind(nFId, nFTy, session.data.id).run();
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "✅ فایل جدید با موفقیت جایگزین شد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);

            case 'WAITING_SUPPORT_LINK':
                if (!text.startsWith('http')) return telegramApi('sendMessage', { chat_id: chatId, text: "⚠️ لینک باید با http یا https شروع شود." }, env);
                await setSetting('support_link', text, env);
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "✅ لینک پشتیبانی و رزرو مشاوره با موفقیت تغییر کرد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);

            case 'WAITING_NEW_ADMIN_ID':
                if (isNaN(text)) return telegramApi('sendMessage', { chat_id: chatId, text: "⚠️ آیدی باید عدد باشد." }, env);
                // پس از دریافت آیدی، نام نمایشی ادمین را می‌خواهیم
                await setSession(userId, 'WAITING_NEW_ADMIN_NAME', { newAdminId: text }, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "📝 لطفاً یک نام نمایشی برای این ادمین وارد کنید (مثلاً: پشتیبان علی):", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);

            case 'WAITING_NEW_ADMIN_NAME':
                const sDataNameAdmin = session.data;
                // ثبت نام ادمین در تنظیمات
                await setSetting(`admin_name_${sDataNameAdmin.newAdminId}`, text, env);
                await setSession(userId, 'WAITING_NEW_ADMIN_PERMS', { newAdminId: sDataNameAdmin.newAdminId, perms: [] }, env);
                return renderAdminPerms(chatId, sDataNameAdmin.newAdminId, [], env);

            case 'WAITING_EDIT_ADMIN_NAME':
                await setSetting(`admin_name_${session.data.targetId}`, text, env);
                const targetAdmin = await env.DB.prepare('SELECT permissions FROM admins WHERE user_id = ?').bind(session.data.targetId).first();
                let pList = targetAdmin ? JSON.parse(targetAdmin.permissions || '[]') : [];
                await setSession(userId, 'WAITING_NEW_ADMIN_PERMS', { newAdminId: session.data.targetId, perms: pList }, env);
                return renderAdminPerms(chatId, session.data.targetId, pList, env);

            case 'WAITING_BROADCAST':
                telegramApi('sendMessage', { chat_id: chatId, text: "⏳ در حال ارسال پیام همگانی... لطفا صبور باشید." }, env);
                const { results } = await env.DB.prepare('SELECT user_id FROM users').all();
                let sent = 0;
                for (const user of results) {
                    try { 
                        await telegramApi('copyMessage', { chat_id: user.user_id, from_chat_id: chatId, message_id: message.message_id }, env); 
                        sent++; 
                    } catch(e) {}
                }
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: `✅ پیام با موفقیت به ${sent} کاربر فعال ارسال شد.`, reply_markup: await getAdminMenu(isSuper, perms) }, env);
            
            case 'WAITING_ADD_CHANNEL':
                const parts = text.split('\n');
                if(parts.length < 2) return telegramApi('sendMessage', { chat_id: chatId, text: "⚠️ فرمت اشتباه است. آیدی و لینک را در دو خط جداگانه بفرستید." }, env);
                let channels = JSON.parse(await getSetting('channels', env) || '[]');
                
                let chanId = parts[0].trim().replace(/\s+/g, '');
                channels.push({ id: chanId, url: parts[1].trim() });
                await setSetting('channels', JSON.stringify(channels), env);
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "✅ کانال به لیست عضویت اجباری اضافه شد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);
        }
    }

    if (session.state === 'WAITING_USER_SEARCH') {
        const sq = `%${text.replace(/\s+/g, '%')}%`;
        const { results } = await env.DB.prepare(`SELECT id, category, description, path_data FROM files WHERE description LIKE ? OR path_data LIKE ? LIMIT 10`).bind(sq, sq).all();
        await setSession(userId, 'IDLE', {}, env);

        if (results.length === 0) return telegramApi('sendMessage', { chat_id: chatId, text: "❌ نتیجه‌ای برای جستجوی شما یافت نشد.", reply_markup: { inline_keyboard: [getNavBtn('u')] } }, env);

        let msg = `🔎 نتایج جستجو برای "${text}":\nجهت دریافت روی فایل مورد نظر کلیک کنید👇\n`;
        let kb = [];
        results.forEach((f) => {
            kb.push([{ text: `📥 ${f.description.substring(0,40)}`, callback_data: `dl_${f.id}` }]);
        });
        kb.push(getNavBtn('u'));
        return telegramApi('sendMessage', { chat_id: chatId, text: msg, reply_markup: { inline_keyboard: kb } }, env);
    }
}

async function handleCallbackQuery(cb, env) {
    const chatId = cb.message.chat.id;
    const data = cb.data;
    const msgId = cb.message.message_id;
    const userId = cb.from.id;

    if (data !== 'check_join') {
        telegramApi('answerCallbackQuery', { callback_query_id: cb.id }, env);
    }

    const { isSuper, isAdmin, perms } = await checkAdmin(userId, env);
    const isMember = await checkChannelMembership(userId, env);
    let session = await getSession(userId, env);

    if (data === 'check_join') {
        if (isMember) {
            telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "✅ عضویت شما تایید شد." }, env);
            return telegramApi('editMessageText', { 
                chat_id: chatId, 
                message_id: msgId, 
                text: `🌟 سلام ${cb.from.first_name || 'دانش‌آموز'} عزیز!\nبه پلتفرم جامع آموزشی پرتو کنکور خوش آمدید.\n\nلطفاً بخش مورد نظر را از منوی زیر انتخاب کنید:`, 
                reply_markup: await getMainMenuKeyboard(env) 
            }, env);
        }
        return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "❌ شما هنوز در کانال(های) تعیین شده عضو نشده‌اید!", show_alert: true }, env);
    }

    if (!isMember) {
        return telegramApi('editMessageText', { 
            chat_id: chatId, 
            message_id: msgId, 
            text: "🔐 شما از کانال خارج شده‌اید یا عضو نیستید.\nبرای استفاده از امکانات ربات، ابتدا در کانال‌های زیر عضو شوید:\n\nپس از عضویت روی دکمه «عضو شدم» کلیک کنید.", 
            reply_markup: await getJoinKeyboard(env) 
        }, env);
    }

    if (data === 'cmd_home') {
        await setSession(userId, 'IDLE', {}, env);
        return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "🏠 منوی اصلی:\nلطفا بخش مورد نظر را انتخاب کنید:", reply_markup: await getMainMenuKeyboard(env) }, env);
    }

    if (data === 'cmd_search') {
        await setSession(userId, 'WAITING_USER_SEARCH', {}, env);
        return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "🔎 نام درس، نام استاد، یا موضوع مورد نظر را جستجو کنید:", reply_markup: { inline_keyboard: [getNavBtn('u')] } }, env);
    }
    
    if (data === 'cmd_favs') {
        const { results } = await env.DB.prepare(`SELECT f.id, f.category, f.description FROM favorites fav JOIN files f ON fav.file_id = f.id WHERE fav.user_id = ? LIMIT 15`).bind(userId).all();
        if (results.length === 0) return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "⭐ لیست علاقه‌مندی‌های شما خالی است.", reply_markup: { inline_keyboard: [getNavBtn('u')] } }, env);
        let msg = "⭐ لیست فایل‌های ذخیره‌شده شما:\nجهت دریافت کلیک کنید👇\n"; let kb = [];
        results.forEach((f) => { 
            kb.push([{ text: `📥 ${f.description.substring(0,40)}`, callback_data: `dl_${f.id}` }]); 
        });
        kb.push(getNavBtn('u'));
        return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: msg, reply_markup: { inline_keyboard: kb } }, env);
    }

    if (data.startsWith('m_')) { 
        const cat = data.split('_')[1];
        await setSession(userId, 'BROWSING', { role: 'u', cat: cat, path: {} }, env);
        if (cat === 'note') return renderStep(chatId, msgId, 'u', cat, 'field', { year: '1405' }, env);
        if (cat === 'exam') return renderStep(chatId, msgId, 'u', cat, 'type', {}, env);
        return renderStep(chatId, msgId, 'u', cat, 'year', {}, env);
    }

    if (data.startsWith('n_')) {
        const p = data.split('_');
        const role = p[1]; const cat = p[2]; const currentStep = p[3];
        const val = p.slice(4).join('_');
        
        if (role === 'a' && !isSuper && !isAdmin) return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "⛔ عدم دسترسی", show_alert: true }, env);

        let pathData = session.data.path || {};

        if (currentStep !== 'BACK') {
            if(val) pathData[currentStep] = val;
            await setSession(userId, 'BROWSING', { role, cat, path: pathData }, env);
        } else {
            const keys = Object.keys(pathData);
            if(keys.length > 0) {
                delete pathData[keys[keys.length - 1]]; 
            }
            if (Object.keys(pathData).length === 0) {
                await setSession(userId, 'IDLE', {}, env);
                if (role === 'a') return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "عملیات لغو شد. شما به پنل مدیریت بازگشتید:", reply_markup: await getAdminMenu(isSuper, perms) }, env);
                else return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "🏠 منوی اصلی:", reply_markup: await getMainMenuKeyboard(env) }, env);
            }
            await setSession(userId, 'BROWSING', { role, cat, path: pathData }, env);
        }

        const nextStep = determineNextStep(cat, pathData);

        if (nextStep === 'DONE') {
            if (role === 'u') return executeUserSearch(chatId, msgId, cat, pathData, env);
            if (role === 'a') {
                await setSession(userId, 'WAITING_FILE_NAME', { cat, path: pathData }, env);
                return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: `📝 عالی! مسیر فایل مشخص شد.\n\nلطفاً یک **نام نمایشی** برای این فایل تایپ کنید (مثلاً: جلسه 1، یا دفترچه سوالات):`, parse_mode: 'Markdown', reply_markup: { inline_keyboard: [getNavBtn('a')] } }, env);
            }
        } else {
            return renderStep(chatId, msgId, role, cat, nextStep, pathData, env);
        }
    }

    if (data.startsWith('dl_')) {
        const id = data.split('_')[1];
        const f = await env.DB.prepare('SELECT * FROM files WHERE id = ?').bind(id).first();
        if (!f) return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "❌ متأسفانه این فایل از سیستم حذف شده است.", show_alert: true }, env);
        
        await logDailyStat('view', env);
        await env.DB.prepare('UPDATE files SET views = views + 1 WHERE id = ?').bind(id).run();

        const favKb = { inline_keyboard: [[{ text: "⭐ ذخیره در علاقه‌مندی‌ها", callback_data: `fav_${id}` }]] };
        const fileTags = buildTagString(f.category, f.path_data);
        const captionText = `📥 **${f.description}**\n\n🏷 تگ‌ها: ${fileTags}\n\n🤖 پرتو کنکور`;
        
        if (f.file_type === 'document') {
            await telegramApi('sendDocument', { chat_id: chatId, document: f.file_id, caption: captionText, parse_mode: 'Markdown', reply_markup: favKb }, env);
        } else if (f.file_type === 'video') {
            await telegramApi('sendVideo', { chat_id: chatId, video: f.file_id, caption: captionText, parse_mode: 'Markdown', reply_markup: favKb }, env);
        } else {
            await telegramApi('sendPhoto', { chat_id: chatId, photo: f.file_id, caption: captionText, parse_mode: 'Markdown', reply_markup: favKb }, env);
        }
        return; 
    }

    if (data.startsWith('fav_')) {
        const fId = data.split('_')[1];
        try {
            await env.DB.prepare('INSERT INTO favorites (user_id, file_id) VALUES (?, ?)').bind(userId, fId).run();
            return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "✅ در لیست علاقه‌مندی‌های شما ذخیره شد!", show_alert: true }, env);
        } catch(e) { return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "⚠️ این فایل قبلاً ذخیره شده بود.", show_alert: true }, env); }
    }

    if (data.startsWith('a_')) {
        if (!isSuper && !isAdmin) return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "⛔ عدم دسترسی", show_alert: true }, env);
        
        if (data === 'a_cancel') {
            await setSession(userId, 'IDLE', {}, env);
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "❌ عملیات لغو شد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);
        }

        if (['a_add_book', 'a_add_video', 'a_add_note', 'a_add_exam'].includes(data)) {
            const cat = data.replace('a_add_', '');
            if(!isSuper && !perms.includes('add_' + cat)) return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "⛔ عدم دسترسی", show_alert: true }, env);
            
            await setSession(userId, 'BROWSING', { role: 'a', cat: cat, path: {} }, env);
            if (cat === 'note') return renderStep(chatId, msgId, 'a', cat, 'field', { year: '1405' }, env);
            if (cat === 'exam') return renderStep(chatId, msgId, 'a', cat, 'type', {}, env);
            return renderStep(chatId, msgId, 'a', cat, 'year', {}, env);
        }

        if (data === 'a_manage_files') {
            await setSession(userId, 'WAITING_SEARCH_ADMIN', {}, env);
            let kb = [
                [{ text: "📂 نمایش همه فایل‌ها", callback_data: "a_show_all" }],
                [{ text: "☢️ حذف تمام فایل‌ها (ریست آیدی)", callback_data: "a_del_all_req" }],
                getNavBtn('a')
            ];
            return telegramApi('editMessageText', { 
                chat_id: chatId, 
                message_id: msgId, 
                text: "🗂 برای مدیریت، کلمه کلیدی یا نام نمایشی فایل را پیام کنید.\n\nهمچنین با استفاده از دکمه زیر می‌توانید تمام فایل‌ها را مشاهده کنید:", 
                reply_markup: {inline_keyboard: kb} 
            }, env);
        }

        if (data === 'a_show_all') {
            return handleAdminFileSearch(chatId, userId, "%", 0, env, msgId);
        }

        if (data === 'a_del_all_req') {
            if(!isSuper) return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "⛔ فقط مدیران اصلی مجاز به این کار هستند.", show_alert: true }, env);
            let kb = [
                [{text:"بله، تمام فایل‌ها حذف و آیدی ریست شود", callback_data:"a_del_all_confirm"}], 
                [{text:"❌ انصراف", callback_data:"a_manage_files"}]
            ];
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "⚠️ **هشدار جدی!**\nآیا از حذف تمام فایل‌های دیتابیس و ریست شدن شماره آیدی‌ها اطمینان دارید؟\nاین عملیات غیرقابل بازگشت است و تمام فایل‌های قبلی پاک خواهند شد.", parse_mode: 'Markdown', reply_markup: {inline_keyboard:kb} }, env);
        }

        if (data === 'a_del_all_confirm') {
            if(!isSuper) return telegramApi('answerCallbackQuery', { callback_query_id: cb.id, text: "⛔ عدم دسترسی.", show_alert: true }, env);
            await env.DB.prepare('DELETE FROM files').run();
            try { await env.DB.prepare("DELETE FROM sqlite_sequence WHERE name='files'").run(); } catch(e){}
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "✅ تمامی فایل‌ها با موفقیت حذف شدند و سیستم آیدی مجدداً از 1 شروع خواهد شد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);
        }

        if (data.startsWith('a_pg_')) { 
            const page = parseInt(data.replace('a_pg_', ''));
            const query = session.state === 'ADMIN_PAGING' ? session.data.query : "%";
            return handleAdminFileSearch(chatId, userId, query, page, env, msgId);
        }

        if (data.startsWith('a_edit_')) {
            const parts = data.split('_'); const action = parts[2]; const id = parts[3];
            if (action === 'cap') {
                await setSession(userId, 'WAITING_EDIT_CAPTION', { id }, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "📝 لطفا نام نمایشی جدید را تایپ کرده و بفرستید:", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
            }
            if (action === 'file') {
                await setSession(userId, 'WAITING_EDIT_FILE', { id }, env);
                return telegramApi('sendMessage', { chat_id: chatId, text: "📥 فایل جدید را جهت جایگزینی بفرستید:", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
            }
            if (action === 'del') {
                await env.DB.prepare(`DELETE FROM files WHERE id = ?`).bind(id).run();
                return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "✅ فایل با موفقیت پاک شد.", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
            }
        }

        if (data === 'a_stats' && isSuper) {
            const u = await env.DB.prepare('SELECT COUNT(*) as c FROM users').first();
            const f = await env.DB.prepare('SELECT category, COUNT(*) as c FROM files GROUP BY category').all();
            const today = new Date().toISOString().split('T')[0];
            const d = await env.DB.prepare('SELECT new_users, views FROM daily_stats WHERE date = ?').bind(today).first();
            
            let fTxt = "";
            if (f.results) f.results.forEach(row => fTxt += `📁 ${CATEGORIES[row.category] || 'فایل'}: ${row.c}\n`);

            let statText = `📊 **آمار زنده پلتفرم:**\n\n👥 کل کاربران: ${u.c}\n\n${fTxt}\n📉 **آمار امروز (${today}):**\n👁 بازدید محتوا: ${d ? d.views : 0}\n🆕 کاربر جدید: ${d ? d.new_users : 0}`;
            
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: statText, parse_mode: 'Markdown', reply_markup: await getAdminMenu(isSuper, perms) }, env);
        }

        if (data === 'a_broadcast' && (isSuper || perms.includes('send_msg'))) {
            await setSession(userId, 'WAITING_BROADCAST', {}, env);
            return telegramApi('sendMessage', { chat_id: chatId, text: "📢 پیامی که می‌خواهید برای همه ارسال شود را بفرستید:", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
        }
        
        if (data === 'a_channels' && (isSuper || perms.includes('manage_channels'))) {
            let channels = JSON.parse(await getSetting('channels', env) || '[]');
            let txt = "⚙️ لیست کانال‌های عضویت اجباری:\n\n";
            channels.forEach((c, i) => txt += `${i+1}. آیدی: ${c.id}\nلینک: ${c.url}\n\n`);
            if(channels.length === 0) txt += "کانالی تنظیم نشده است.";
            return telegramApi('editMessageText', { 
                chat_id: chatId, message_id: msgId, text: txt, 
                reply_markup: { inline_keyboard: [[{text:"➕ افزودن کانال جدید", callback_data:"a_add_chan"}, {text:"➖ حذف همه کانال‌ها", callback_data:"a_del_chan"}], getNavBtn('a')] } 
            }, env);
        }
        
        if (data === 'a_support_link' && (isSuper || perms.includes('manage_channels'))) {
            await setSession(userId, 'WAITING_SUPPORT_LINK', {}, env);
            return telegramApi('sendMessage', { chat_id: chatId, text: "🔗 لطفاً لینک جدید دکمه «پشتیبانی و رزرو مشاوره» را ارسال کنید:\n(لینک باید با http یا https شروع شود)", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
        }

        if (data === 'a_add_chan') {
            await setSession(userId, 'WAITING_ADD_CHANNEL', {}, env);
            return telegramApi('sendMessage', { chat_id: chatId, text: "آیدی عددی کانال (با پیشوند -100) را در خط اول، و لینک آن را در خط دوم بفرستید.\n\nمثال:\n-100123456789\nhttps://t.me/parto_konkoour", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
        }

        if (data === 'a_del_chan') {
            await setSetting('channels', '[]', env);
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "✅ سیستم عضویت اجباری غیرفعال و تمام کانال‌ها حذف شدند.", reply_markup: await getAdminMenu(isSuper, perms) }, env);
        }

        if (data === 'a_admins' && isSuper) {
            const { results } = await env.DB.prepare('SELECT user_id FROM admins').all();
            let kb = [[{text:"➕ افزودن ادمین جدید", callback_data:"a_add_admin"}]];
            if(results) {
                for (const a of results) {
                    let name = await getAdminName(a.user_id, env);
                    kb.push([
                        {text: `✏️ ${name}`, callback_data:`a_editadmin_${a.user_id}`},
                        {text: `🗑 حذف`, callback_data:`a_deladmin_${a.user_id}`}
                    ]);
                }
            }
            kb.push(getNavBtn('a'));
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "👮‍♂️ لیست ادمین‌ها:", reply_markup: { inline_keyboard: kb } }, env);
        }

        if (data === 'a_add_admin') {
            await setSession(userId, 'WAITING_NEW_ADMIN_ID', {}, env);
            return telegramApi('sendMessage', { chat_id: chatId, text: "لطفاً آیدی عددی (User ID) ادمین جدید را بفرستید:", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
        }

        if (data.startsWith('a_editadmin_')) {
            const targetId = data.replace('a_editadmin_', '');
            const target = await env.DB.prepare('SELECT permissions FROM admins WHERE user_id = ?').bind(targetId).first();
            let pList = target ? JSON.parse(target.permissions || '[]') : [];
            await setSession(userId, 'WAITING_NEW_ADMIN_PERMS', { newAdminId: targetId, perms: pList }, env);
            return renderAdminPerms(chatId, targetId, pList, env, msgId);
        }
        
        if (data.startsWith('a_editname_')) {
            const targetId = data.replace('a_editname_', '');
            await setSession(userId, 'WAITING_EDIT_ADMIN_NAME', { targetId }, env);
            return telegramApi('sendMessage', { chat_id: chatId, text: "📝 لطفاً نام نمایشی جدید را وارد کنید:", reply_markup: {inline_keyboard:[getNavBtn('a')]} }, env);
        }

        if (data.startsWith('a_deladmin_')) {
            const targetId = data.replace('a_deladmin_', '');
            await env.DB.prepare('DELETE FROM admins WHERE user_id = ?').bind(targetId).run();
            // پاک کردن نام نمایشی از تنظیمات نیز ایده خوبی است
            await setSetting(`admin_name_${targetId}`, null, env);
            return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: `✅ ادمین ${targetId} با موفقیت حذف شد.`, reply_markup: await getAdminMenu(isSuper, perms) }, env);
        }

        if (data.startsWith('a_perm_')) {
            const pId = data.replace('a_perm_', '');
            let sData = session.data;
            if (pId === 'save') {
                await env.DB.prepare('INSERT INTO admins (user_id, added_by, permissions) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET permissions=excluded.permissions').bind(sData.newAdminId, userId, JSON.stringify(sData.perms)).run();
                await setSession(userId, 'IDLE', {}, env);
                return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "✅ تغییرات ادمین ذخیره شد.", reply_markup: await getAdminMenu(isSuper, perms) }, env);
            }
            if (sData.perms.includes(pId)) sData.perms = sData.perms.filter(x => x !== pId);
            else sData.perms.push(pId);
            await setSession(userId, 'WAITING_NEW_ADMIN_PERMS', sData, env);
            return renderAdminPerms(chatId, sData.newAdminId, sData.perms, env, msgId);
        }
    }
}

function determineNextStep(cat, path) {
    if (cat === 'book') {
        if (!path.year) return 'year';
        if (!path.field) return 'field';
        if (!path.subject) return 'subject';
        if (!path.publisher) return 'publisher';
        if (path.field === 'fr') return 'DONE'; 
        if (!path.type) return 'type';
        return 'DONE';
    }
    if (cat === 'video') {
        if (!path.year) return 'year';
        if (!path.field) return 'field';
        if (!path.subject) return 'subject';
        if (path.subject !== 'سلامت و بهداشت' && !path.teacher) return 'teacher'; 
        if (!path.course) return 'course';
        return 'DONE';
    }
    if (cat === 'note') {
        if (!path.year) return 'year';
        if (!path.field) return 'field';
        if (!path.subject) return 'subject';
        return 'DONE';
    }
    if (cat === 'exam') {
        if (!path.type) return 'type';
        if (path.type === 'آزمایشی') {
            if (!path.inst) return 'inst';
            if (!path.year) return 'year';
            if (!path.field) return 'field';
            return 'DONE';
        }
        if (path.type === 'نهایی') {
            if (!path.year) return 'year';
            if (!path.month) return 'month';
            if (!path.field) return 'field';
            if (!path.subject) return 'subject';
            return 'DONE';
        }
        if (path.type === 'کنکور') {
            if (!path.year) return 'year';
            if (!path.field) return 'field';
            return 'DONE';
        }
    }
    return 'DONE'; 
}

async function renderStep(chatId, msgId, role, cat, step, path, env) {
    if (!step) return; 

    const stepName = STEP_NAMES[step] || step;
    let txt = `📍 مرحله: انتخاب ${stepName} 👇\n\nلطفا گزینه مورد نظر را انتخاب کنید:`;
    let kb = [];
    const cbPre = `n_${role}_${cat}_${step}_`;
    let row = [];

    const pushBtn = (text, data, maxRow = 2) => {
        row.push({text: text, callback_data: data});
        if (row.length >= maxRow) { kb.push(row); row = []; }
    };

    switch(step) {
        case 'year':
            const yrs = (cat === 'exam') ? DATA.exam_years : (cat === 'note' ? ["1405"] : DATA.years);
            yrs.forEach(y => pushBtn(`📅 ${y}`, cbPre + y, 2));
            break;
        case 'field':
            Object.keys(DATA.fields).forEach(f => pushBtn(DATA.fields[f], cbPre + f, 2));
            break;
        case 'subject':
            if(DATA.subjects[path.field]) DATA.subjects[path.field].forEach(s => pushBtn(`📖 ${s}`, cbPre + s, 2));
            break;
        case 'publisher':
            if(DATA.publishers[path.field]) DATA.publishers[path.field].forEach(p => pushBtn(p, cbPre + p, 2));
            break;
        case 'type':
            if (cat === 'exam') {
                pushBtn("🧪 آزمون آزمایشی", cbPre + "آزمایشی", 1);
                pushBtn("📄 آزمون نهایی", cbPre + "نهایی", 1);
                pushBtn("🎯 کنکور", cbPre + "کنکور", 1);
            } else {
                const types = path.field === 'om' ? DATA.book_types['om'] : DATA.book_types['regular'];
                types.forEach(t => pushBtn(t, cbPre + t.split(' ')[1], 2)); 
            }
            break;
        case 'teacher':
            const teachers = (DATA.teachers[path.field] && DATA.teachers[path.field][path.subject]) ? DATA.teachers[path.field][path.subject] : [];
            if(teachers.length === 0) return handleCallbackQuery({id: '0', from: {id: chatId}, message: {chat: {id: chatId}, message_id: msgId}, data: `n_${role}_${cat}_teacher_none`}, env); 
            teachers.forEach(t => pushBtn(`👨‍🏫 ${t}`, cbPre + t, 2));
            break;
        case 'course':
            const courses = ['fr', 'om'].includes(path.field) ? DATA.courses['other'] : DATA.courses['regular'];
            courses.forEach(c => pushBtn(c, cbPre + c.split(' ')[1], 1));
            break;
        case 'inst':
            pushBtn("🟣 ماز", cbPre + "ماز", 2); pushBtn("🔵 قلمچی", cbPre + "قلمچی", 2);
            break;
        case 'month':
            pushBtn("🌸 خرداد", cbPre + "خرداد", 3); pushBtn("☀️ شهریور", cbPre + "شهریور", 3); pushBtn("❄️ دی", cbPre + "دی", 3);
            break;
    }
    if (row.length > 0) kb.push(row);

    kb.push([{text: "🔙 بازگشت به قبل", callback_data: `n_${role}_${cat}_BACK`}]);
    if (role === 'u') kb.push([{text: "🏠 منوی اصلی", callback_data: "cmd_home"}]);
    else kb.push([{text: "❌ لغو عملیات ادمین", callback_data: "a_cancel"}]);

    return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: txt, reply_markup: { inline_keyboard: kb } }, env);
}

async function executeUserSearch(chatId, msgId, cat, path, env) {
    let q = `SELECT * FROM files WHERE category = '${cat}'`;
    for (const key in path) {
        if(path[key] !== 'none') q += ` AND path_data LIKE '%"${key}":"${path[key]}"%'`;
    }
    q += ` LIMIT 30`;
    
    const { results } = await env.DB.prepare(q).all();
    if (!results || results.length === 0) return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: "❌ در حال حاضر فایلی مطابق با این انتخاب در دیتابیس وجود ندارد.", reply_markup: {inline_keyboard: [[{text: "🔙 بازگشت به قبل", callback_data: `n_u_${cat}_BACK`}], [{text: "🏠 منوی اصلی", callback_data: "cmd_home"}]]} }, env);

    let txt = `✅ فایل‌های موجود برای انتخاب شما:\n\nجهت دریافت روی دکمه مربوطه کلیک کنید👇`;
    let kb = [];
    results.forEach(f => {
        kb.push([{ text: `📥 ${f.description || 'فایل'}`, callback_data: `dl_${f.id}` }]);
    });
    
    kb.push([{text: "🔙 بازگشت به مراحل قبل", callback_data: `n_u_${cat}_BACK`}]);
    kb.push([{text: "🏠 منوی اصلی", callback_data: "cmd_home"}]);

    return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: txt, reply_markup: { inline_keyboard: kb } }, env);
}

function buildTagString(cat, pathStr) {
    try {
        const p = JSON.parse(pathStr || '{}');
        let tags = [];
        if(p.type && cat === 'exam') tags.push(p.type);
        if(p.inst) tags.push(p.inst);
        if(p.year) tags.push(p.year);
        if(p.month) tags.push(p.month);
        if(p.field) {
            let fieldName = DATA.fields[p.field] || p.field;
            tags.push(fieldName.replace(/[^\u0600-\u06FF\s]/g, '').trim()); 
        }
        if(p.subject) tags.push(p.subject);
        if(p.teacher) tags.push(p.teacher);
        if(p.publisher) tags.push(p.publisher);
        if(p.course) tags.push(p.course);
        if(p.type && cat !== 'exam') tags.push(p.type);
        return tags.join(' - ');
    } catch(e) { return ''; }
}

async function handleAdminFileSearch(chatId, userId, query, page, env, msgId = null) {
    const limit = 10; const offset = page * limit;
    await setSession(userId, 'ADMIN_PAGING', { query: query }, env);

    let dbQuery = `SELECT * FROM files WHERE description LIKE ? OR id = ? ORDER BY id DESC LIMIT ? OFFSET ?`;
    if(query === '%') dbQuery = `SELECT * FROM files ORDER BY id DESC LIMIT ? OFFSET ?`;

    const bindings = query === '%' ? [limit, offset] : [`%${query}%`, query, limit, offset];
    const { results } = await env.DB.prepare(dbQuery).bind(...bindings).all();
    
    if (!results || (results.length === 0 && page === 0)) {
        const msg = { chat_id: chatId, text: "❌ فایلی یافت نشد.", reply_markup: {inline_keyboard:[getNavBtn('a')]} };
        if(msgId) return telegramApi('editMessageText', {...msg, message_id: msgId}, env);
        return telegramApi('sendMessage', msg, env);
    }
    if (results.length === 0 && page > 0) return telegramApi('answerCallbackQuery', { callback_query_id: chatId, text: "آخرین صفحه است." }, env); 
    
    let txt = `🗂 مدیریت فایل‌ها (صفحه ${page + 1}):\n\n`;
    let kb = [];
    results.forEach(f => {
        let tags = buildTagString(f.category, f.path_data);
        txt += `▪️ [${CATEGORIES[f.category] || 'فایل'}] ${tags ? ' - ' + tags : ''}\n`;
        txt += `📝 نام: ${f.description || 'بدون نام'} | 🆔 ID:${f.id}\n\n`;
        
        kb.push([
            { text: `✏️ نام (${f.id})`, callback_data: `a_edit_cap_${f.id}` }, 
            { text: `🔄 تعویض فایل (${f.id})`, callback_data: `a_edit_file_${f.id}` },
            { text: `🗑 حذف (${f.id})`, callback_data: `a_edit_del_${f.id}` }
        ]);
    });

    let nav = [];
    if(page > 0) nav.push({text: "◀️ قبلی", callback_data: `a_pg_${page-1}`});
    if(results.length === limit) nav.push({text: "بعدی ▶️", callback_data: `a_pg_${page+1}`});
    if(nav.length > 0) kb.push(nav);
    kb.push(getNavBtn('a'));

    if(msgId) return telegramApi('editMessageText', { chat_id: chatId, message_id: msgId, text: txt, reply_markup: {inline_keyboard: kb} }, env);
    return telegramApi('sendMessage', { chat_id: chatId, text: txt, reply_markup: {inline_keyboard: kb} }, env);
}

async function renderAdminPerms(chatId, newAdminId, currentPerms, env, msgId = null) {
    let kb = [];
    PERMISSIONS.forEach(p => {
        const mark = currentPerms.includes(p.id) ? "✅ " : "❌ ";
        kb.push([{ text: mark + p.name, callback_data: `a_perm_${p.id}` }]);
    });
    // دکمه ویرایش نام نمایشی
    kb.push([{ text: "📝 ویرایش نام نمایشی ادمین", callback_data: `a_editname_${newAdminId}` }]);
    kb.push([{ text: "💾 ذخیره دسترسی‌ها", callback_data: "a_perm_save" }]);
    kb.push(getNavBtn('a'));
    
    let adminName = await getAdminName(newAdminId, env);
    const params = { chat_id: chatId, text: `تنظیم دسترسی برای: **${adminName}** (${newAdminId})\n\nبرای تغییر روی دکمه‌ها کلیک کنید.`, parse_mode: 'Markdown', reply_markup: {inline_keyboard: kb} };
    if (msgId) return telegramApi('editMessageText', { ...params, message_id: msgId }, env);
    return telegramApi('sendMessage', params, env);
}

async function getSession(userId, env) {
    try {
        const r = await env.DB.prepare("SELECT state, data FROM sessions WHERE user_id = ?").bind(userId).first();
        if (r) return { state: r.state, data: JSON.parse(r.data || '{}') };
    } catch(e){}
    return { state: 'IDLE', data: {} };
}
async function setSession(userId, state, data, env) {
    try { await env.DB.prepare("INSERT INTO sessions (user_id, state, data) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET state=excluded.state, data=excluded.data, last_updated=CURRENT_TIMESTAMP").bind(userId, state, JSON.stringify(data)).run(); } catch(e){}
}
async function getSetting(key, env) {
    try { const r = await env.DB.prepare("SELECT value FROM settings WHERE key = ?").bind(key).first(); return r ? r.value : null; } catch(e){ return null; }
}
async function setSetting(key, val, env) {
    if(val === null) {
        try { await env.DB.prepare("DELETE FROM settings WHERE key = ?").bind(key).run(); } catch(e){}
    } else {
        try { await env.DB.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(key, val).run(); } catch(e){}
    }
}
async function checkAdmin(userId, env) {
    const superAdmins = env.SUPER_ADMINS ? env.SUPER_ADMINS.split(',').map(id => parseInt(id.trim())) : [];
    const isSuper = superAdmins.includes(userId);
    if (isSuper) return { isSuper: true, isAdmin: true, perms: [] };
    try {
        const admin = await env.DB.prepare("SELECT permissions FROM admins WHERE user_id = ?").bind(userId).first();
        if (admin) return { isSuper: false, isAdmin: true, perms: JSON.parse(admin.permissions || '[]') };
    } catch(e){}
    return { isSuper: false, isAdmin: false, perms: [] };
}
async function getAdminName(id, env) {
    return await getSetting(`admin_name_${id}`, env) || `ادمین ${id}`;
}

// -----------------------------------------------------------
// 🔧 توابع بررسی عضویت اجباری
// -----------------------------------------------------------
async function checkChannelMembership(userId, env) {
    const { isSuper, isAdmin } = await checkAdmin(userId, env);
    if (isSuper || isAdmin) return true; 
    
    try {
        const channelsStr = await getSetting('channels', env);
        if (!channelsStr) return true; 
        const channels = JSON.parse(channelsStr);
        if (!channels || channels.length === 0) return true;

        for (const c of channels) {
            const res = await telegramApi('getChatMember', { chat_id: c.id, user_id: Number(userId) }, env);
            
            if (!res.ok) {
                console.error(`CheckMembership Failed for Chat: ${c.id}`, res);
                return false; 
            }

            const status = res.result.status;
            if (!['member', 'administrator', 'creator', 'restricted'].includes(status)) {
                return false;
            }
        }
        return true;
    } catch(e){ 
        console.error("Membership Check Exception:", e);
        return true; 
    }
}

async function getJoinKeyboard(env) {
    const channelsStr = await getSetting('channels', env);
    const channels = JSON.parse(channelsStr || '[]');
    let kb = [];
    channels.forEach((c, index) => kb.push([{ text: `📢 عضویت در کانال ${index + 1}`, url: c.url }]));
    kb.push([{ text: "✅ عضو شدم؛ بررسی عضویت", callback_data: "check_join" }]);
    return { inline_keyboard: kb };
}

async function sendJoinPrompt(chatId, env) {
    return telegramApi('sendMessage', {
        chat_id: chatId, 
        text: "🔐 برای استفاده از امکانات ربات پرتو کنکور، ابتدا در کانال‌های زیر عضو شوید:\n\nپس از عضویت روی دکمه «عضو شدم» کلیک کنید.", 
        reply_markup: await getJoinKeyboard(env)
    }, env);
}