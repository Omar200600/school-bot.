// app-school.js - ملف التحكم المخصص للمدارس والمراكز التعليمية
const LICENSE_KEY = "OMAR-AXIS-2026-XYZ"; 
const WHATSAPP_NUMBER = "967777777777"; // رقم إدارة المدرسة

const businessData = {
    name: "أكاديمية التميز التعليمية",
    type: "school",
    hours: "من السبت إلى الخميس، من 9 صباحاً حتى 2 ظهراً ومن 4 عصراً حتى 8 مساءً",
    welcomeText: "مرحباً بك في أكاديمية التميز! كيف يمكنني مساعدتك اليوم في تصفح الدورات التعليمية أو تسجيل الطلاب؟ 📚",
    items: [
        { name: "دورة الفيزياء", price: "5000 ريال", category: "ثانوية عامة", status: "متوفر", extraInfo: "شرح كامل للمنهج مع تجارب تفاعلية" },
        { name: "دورة الكيمياء", price: "5000 ريال", category: "ثانوية عامة", status: "متوفر", extraInfo: "شرح تفصيلي للمركبات والمعادلات" },
        { name: "كتاب المراجعة", price: "1500 ريال", category: "كتب وملخصات", status: "متوفر", extraInfo: "ملخص شامل لجميع القوانين والأسئلة المتوقعة" }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById('botName')) document.getElementById('botName').innerText = businessData.name;
    if (document.getElementById('welcomeMessage')) document.getElementById('welcomeMessage').innerText = businessData.welcomeText;
});

async function getAIResponse(userMessage) {
    if (LICENSE_KEY !== "OMAR-AXIS-2026-XYZ") return;
    const messageLower = userMessage.toLowerCase().trim();

    if (messageLower.includes("دوام") || messageLower.includes("وقت") || messageLower.includes("تسجيل") || messageLower.includes("مواعيد")) {
        appendMessage(`مواعيد استقبال الطلاب والتسجيل في ${businessData.name} هي: ${businessData.hours}`, 'bot');
        return;
    }

    let foundItems = [];
    for (let item of businessData.items) {
        if (messageLower.includes(item.name.toLowerCase()) || (item.extraInfo && messageLower.includes(item.extraInfo.toLowerCase()))) {
            foundItems.push(item);
        }
    }

    if (foundItems.length > 0) {
        foundItems.forEach(item => {
            if (item.status === "متوفر") {
                const whatsappText = encodeURIComponent(`مرحباً إدارة ${businessData.name}، أود التسجيل والاستفسار عن: (${item.name}) بسعر ${item.price} لولدي.`);
                const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;
                const responseHtml = `
                    <div style="margin-bottom: 5px;">
                        <strong>📚 ${item.name}</strong><br>
                        💰 رسوم الاشتراك: ${item.price}<br>
                        💡 التفاصيل: ${item.extraInfo}<br>
                        ✅ حالة التسجيل: مفتوح حالياً
                    </div>
                    <a href="${whatsappUrl}" target="_blank" class="whatsapp-btn" style="background-color: #2a5298; display: inline-flex; align-items: center; gap: 8px; color: white; padding: 8px 15px; border-radius: 20px; text-decoration: none; font-size: 13px; font-weight: bold; margin-top: 5px;">
                         تأكيد التسجيل عبر الواتساب 💬
                    </a>
                `;
                appendHtmlMessage(responseHtml, 'bot');
            }
        });
        return;
    }

    appendMessage(`أهلاً بك! بخصوص استفسارك حول "${userMessage}"، تم توجيه طلبك لإدارة القبول والتسجيل للتواصل معك والإجابة عن كافة تفاصيل دورتك الدراسية.`, 'bot');
}
