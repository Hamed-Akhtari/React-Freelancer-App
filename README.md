<div align="center">

# 🧑‍💻 اپلیکیشن فریلنسری 🧑‍💻

  
<span dir="rtl">**✨ Protected Routes هوشمند | مدیریت State با React Query | سه نقش کاربری کاملاً مجزا ✨**</span>


![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React_Router_DOM](https://img.shields.io/badge/React_Router_DOM-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![React_Query](https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![React_Hook_Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Tailwind_CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<sub>⚠️ توجه: فقط بخش Frontend پروژه توسط من توسعه داده شده است و بخش Backend توسط توسعه‌دهنده دیگری نوشته شده و در ریپازیتوری قرار گرفته است.</sub>

</div>

![Image](screenshots/FreelanceringApp-responsive-mockup.jpg)

🖼️ پیش‌نمایش پروژه:

<div align="center">
  
  | 🖥️  [نمایش زنده (دسکتاپ)](screenshots/desktop-demo.gif) |
| ---------------- |  

</div>


## 🎯 معرفی پروژه

**یک اپلیکیشن فریلنسری پیشرفته با سه نقش کاربری (ادمین، کارفرما، فریلنسر) که به هر کاربر بر اساس نقشش دسترسی‌های کاملاً متفاوتی می‌دهد.**

## 👥 نقش‌های کاربری

<div dir="rtl" align="center">

| نقش |	دسترسی‌ها	| پنل مختص |
| --------- | --------- | --------- |
| 👑 ادمین | مدیریت کاربران، دسته‌بندی‌ها، مشاهده همه پروژه‌ها و درخواست‌ها | admin/ |
| 🏢 کارفرما | ایجاد و مدیریت پروژه‌ها، مشاهده و تایید درخواست‌های فریلنسرها | owner/ |
| 💼 فریلنسر | جستجوی پروژه‌ها، ارسال درخواست، مدیریت درخواست‌های ارسال شده | freelancer/ |
</div>



## 🏗️ ساختار پروژه
```text
React-Freelancer-App/
├── 📁 frontend/                  #(توسعه: حامد اختری) Frontend بخش
│   ├── 📁 src/
│   │   ├── 📁 features/                  # ماژول‌های اصلی
│   │   ├── 📁 shared/                    # کامپوننت‌های اشتراکی
│   │   ├── App.jsx                    # روتینگ اصلی
│   │   └── main.jsx                   # نقطه ورود برنامه
│   └── package.json               # وابستگی‌های Frontend
├── 📁 backend/               # (توسعه: صاحب محمدی) Backend بخش
├── 📁 screenshots/           # تصاویر نمونه از برنامه
└── README.md                  # مستندات پروژه
```


## ✨ ویژگی‌های کلیدی Frontend

<div dir="rtl" align="right">
  
✅ **سیستم احراز هویت پیشرفته** - ورود با OTP (کد یکبارمصرف) و تکمیل پروفایل

✅ <span dir="rtl">**Protected Routes هوشمند**</span>&nbsp;- دسترسی‌ بر اساس نقش کاربر

✅ **داشبوردهای اختصاصی** - آمار متفاوت برای هر نقش کاربری

✅ **مدیریت کامل پروژه‌ها** - ایجاد، ویرایش، حذف و تغییر وضعیت پروژه‌ها

✅ **سیستم درخواست (Proposal)** - ارسال و مدیریت درخواست‌های فریلنسری

✅ **مدیریت کاربران** - تغییر وضعیت کاربران توسط ادمین

✅ **دسته‌بندی‌های پویا** - ایجاد و مدیریت دسته‌بندی‌های پروژه

✅ **حالت تاریک/روشن** - پشتیبانی از Dark Mode با ذخیره‌سازی ترجیح کاربر

✅ **ریسپانسیو کامل** - طراحی واکنش‌گرا برای موبایل، تبلت و دسکتاپ

✅ **اعتبارسنجی فرم‌ها** - استفاده از React Hook Form با اعتبارسنجی فارسی

✅ <span dir="rtl">**Caching پیشرفته**</span>&nbsp;- مدیریت state سرور با React Query


</div>


## 🛠️ تکنولوژی‌های استفاده شده در Frontend

<div dir="rtl" align="center">
  
  | تکنولوژی         | کاربرد                                |
| ---------------- | ------------------------------------- |
| **React 19**        | کتابخانه اصلی رابط کاربری      |
| **React Router DOM 7**         | مدیریت مسیرهای Protected |
| **React Query (TanStack)**   | مدیریت state سرور و caching               |
| **React Hook Form** | مدیریت و اعتبارسنجی فرم‌ها                        |
| **Tailwind CSS** | استایل‌دهی و طراحی واکنش‌گرا                       |
| **Axios** | ارسال درخواست‌های HTTP                       |
| **React Hot Toast** | نمایش نوتیفیکیشن‌ها                       |
| **React Icons** | آیکون‌های زیبا                       |
| **Headless UI** | کامپوننت‌های بدون استایل                       |
| **React OTP Input** | ورود کد تأیید OTP                       |
| **React Tag Input** | مدیریت تگ‌ها در پروژه‌ها                       |
| **React Multi Date Picker** | انتخاب تاریخ شمسی                       |
| **Query String** | مدیریت پارامترهای URL                       |

</div>

## 🚀 ساختار Frontend

```text
frontend/
├── 📁 src/
│   ├── 📁 features/                # ماژول‌های اصلی
│   │   ├── 📁 admin/                   # پنل مدیریت
│   │   │   ├── 📁 components/              # کامپوننت‌های ادمین
│   │   │   ├── 📁 hooks/                   # هوک‌های ادمین
│   │   │   ├── 📁 pages/                   # صفحات ادمین
│   │   │   └── 📁 services/                # ادمین API سرویس‌های
│   │   ├── 📁 authentication/          # احراز هویت
│   │   ├── 📁 categories/              # دسته‌بندی‌ها
│   │   ├── 📁 freelancer/              # پنل فریلنسر
│   │   ├── 📁 owner/                   # پنل کارفرما
│   │   ├── 📁 project/                 # صفحه تک پروژه
│   │   ├── 📁 projects/                # مدیریت پروژه‌ها
│   │   └── 📁 proposals/               # مدیریت درخواست‌ها
│   ├── 📁 shared/                  # کامپوننت‌های اشتراکی
│   │   ├── 📁 components/              # کامپوننت‌های عمومی
│   │   ├── 📁 context/                 # Context API
│   │   ├── 📁 hooks/                   # هوک‌های سفارشی
│   │   ├── 📁 layout/                  # لایه‌بندی‌ها
│   │   ├── 📁 services/                # HTTP سرویس‌های
│   │   └── 📁 utils/                   # ابزارهای کمکی
│   ├── App.jsx                 # روتینگ اصلی
│   └── main.jsx                # نقطه ورود برنامه
└── package.json                # وابستگی‌های پروژه
```

>
## 🎯 قابلیت‌های کلیدی Frontend

**۱. سیستم احراز هویت با OTP**

ورود با شماره موبایل و کد تأیید:

```javascript
const sendOtpHandler = async (data) => {
  try {
    const { message } = await mutateAsync(data);
    setStep(2); // رفتن به مرحله وارد کردن کد
    toast.success(message);
    setTime(RESEND_TIME); // زمان ارسال مجدد
  } catch (error) {
    toast.error(error?.response?.data?.message);
  }
};
```

<div align="right">
  
<span dir="rtl">**۲. Protected Routes هوشمند**</span>

</div>

بررسی همزمان احراز هویت و دسترسی:

```javascript
function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const { isLoading, isAuthenticated, isAuthorized, isVerified } = useAuthorize();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/auth");
    if (!isVerified && !isLoading) {
      toast.error("پروفایل شما هنوز تائید نشده است");
      navigate("/");
    }
    if (!isAuthorized && !isLoading) navigate("/not-access", { replace: true });
  }, [isAuthenticated, isAuthorized, isLoading, navigate, isVerified]);

  if (isLoading) return <Loading />;
  if (isAuthenticated && isAuthorized) return children;
}
```

**۳. مدیریت پروژه‌ها با React Hook Form**

ایجاد پروژه با فیلدهای پیشرفته:

```javascript
const onSubmit = (data) => {
  const newProject = {
    ...data,
    deadline: new Date(date).toISOString(),
    tags, // تگ‌های داینامیک با react-tag-input-component
  };
  
  createProject(newProject, {
    onSuccess: () => {
      onClose();
      reset();
    },
  });
};
```

**۴. سیستم درخواست (Proposal)**

ارسال درخواست توسط فریلنسر:

```javascript
const CreateProposal = ({ projectId, onClose }) => {
  const { createProposal, isCreating } = useCreateProposal();
  
  const onSubmit = (data) => {
    createProposal(
      { ...data, projectId },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField name="description" label="توضیحات" />
      <TextField name="price" label="قیمت" formatNumber={true} />
      <TextField name="duration" label="مدت زمان (روز)" />
      <button type="submit">ارسال درخواست</button>
    </form>
  );
};
```

## 🎨 کامپوننت‌های اصلی

**🔐 کامپوننت‌های احراز هویت**
* <span dir="rtl">AuthContainer </span> - مدیریت مراحل ورود با react-otp-input
* <span dir="rtl">CompleteProfileForm</span> - فرم تکمیل پروفایل با react-hook-form
* <span dir="rtl">SendOTPForm / CheckOTPForm</span> - فرم‌های ارسال و بررسی کد تأیید

**👑 کامپوننت‌های پنل ادمین**

* <span dir="rtl">UserTable</span> - نمایش لیست کاربران با قابلیت تغییر وضعیت
* <span dir="rtl">ChangeUserStatus</span> - مودال تغییر وضعیت کاربر
* <span dir="rtl">Stats</span> - کارت‌های آمار با react-icons
* <span dir="rtl">CategoriesTable</span> - مدیریت دسته‌بندی‌ها



 
**🏢 کامپوننت‌های پنل کارفرما**

* <span dir="rtl">ProjectsTable</span> - نمایش پروژه‌های ایجاد شده
* <span dir="rtl">CreateProjectForm</span> - فرم ایجاد/ویرایش پروژه با react-tag-input-component
* <span dir="rtl">ToggleProjectStatus</span> - تغییر وضعیت پروژه با @headlessui/react
* <span dir="rtl">ProposalsTable</span> - مشاهده درخواست‌های دریافتی

**💼 کامپوننت‌های پنل فریلنسر**

* <span dir="rtl">ProjectsHeader</span> - هدر با فیلترهای جستجوی پیشرفته
* <span dir="rtl">ProjectsTable</span> - لیست پروژه‌های قابل درخواست
* <span dir="rtl">CreateProposal</span> - فرم ارسال درخواست برای پروژه
* <span dir="rtl">ProposalTable</span> - لیست درخواست‌های ارسال شده

**🧩 کامپوننت‌های اشتراکی**

* <span dir="rtl">AppLayout</span> - لایه‌بندی اصلی با سایدبار و هدر
* <span dir="rtl">ProtectedRoute</span> - محافظت از مسیرها
* <span dir="rtl">Table</span> - کامپوننت جدول قابل استفاده مجدد
* <span dir="rtl">Modal</span> - مودال با قابلیت خارج کلیک
* <span dir="rtl">TextField / RHFSelect</span> - فیلدهای فرم با اعتبارسنجی
* <span dir="rtl">DarkModeToggle</span> - دکمه تغییر حالت تاریک/روشن

## 🔧 هوک‌ها و Context

**📦 هوک‌های سفارشی**

* <span dir="rtl">useAuthorize</span> - بررسی دسترسی کاربر بر اساس نقش و وضعیت
* <span dir="rtl">useRoleNavigation</span> - نویگیشن هوشمند بر اساس نقش کاربر
* <span dir="rtl">useProjects</span> - دریافت پروژه‌ها با فیلترهای پویا
* <span dir="rtl">useOutsideClick</span> - تشخیص کلیک خارج از کامپوننت
* <span dir="rtl">useMoveBack</span> - بازگشت به صفحه قبلی

<div dir="rtl" align="right">
  
## 🌙 Context API

useLocalStorageState مدیریت حالت تاریک/روشن در سطح برنامه با - **DarkModeContext**

</div>

```javascript
export function DarkModeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useLocalStorageState(
    "isDarkMode",
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark-mode");
    } else {
      document.documentElement.classList.remove("dark-mode");
    }
  }, [isDarkMode]);
  
  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}
```

<div dir="rtl" align="right">

## API Endpoints 🔌

</div>

**احراز هویت**

```text
POST   /user/get-otp                # دریافت کد تأیید
POST   /user/check-otp              # بررسی کد تأیید
POST   /user/complete-profile       # تکمیل پروفایل
GET    /user/profile                # دریافت اطلاعات کاربر
POST   /user/logout                 # خروج از سیستم
```

**پروژه‌ها**

```text
GET    /project/owner-projects      # پروژه‌های کارفرما
GET    /project/list                # لیست پروژه‌ها (فریلنسر)
POST   /project/add                 # ایجاد پروژه جدید
PATCH  /project/update/:id          # ویرایش پروژه
DELETE /project/:id                 # حذف پروژه
GET    /project/:id                 # جزئیات پروژه
```

**درخواست‌ها (Proposals)**
```text
GET    /proposal/list               # لیست درخواست‌ها
POST   /proposal/add                # ایجاد درخواست جدید
PATCH  /proposal/:id                # تغییر وضعیت درخواست
```

**مدیریت (ادمین)**
```text
GET    /admin/user/list             # لیست کاربران
PATCH  /admin/user/verify/:id       # تغییر وضعیت کاربر
GET    /category/list               # لیست دسته‌بندی‌ها
POST   /category/add                # ایجاد دسته‌بندی
PATCH  /category/update/:id         # ویرایش دسته‌بندی
DELETE /category/:id                # حذف دسته‌بندی
```


## 🚀 مراحل نصب و اجرا

**1. کلون پروژه**

```bash
git clone https://github.com/Hamed-Akhtari/React-Freelancer-App.git
cd React-Freelancer-App
```

**2. راه‌اندازی Backend (توسعه: صاحب محمدی)**
```bash
cd backend
npm install
npm start
# Backend روی http://localhost:5000 اجرا می‌شود
```

**3. راه‌اندازی Frontend (توسعه: حامد اختری)**
```bash
cd ../frontend
npm install
npm run dev
# Frontend روی http://localhost:5173 اجرا می‌شود
```
**4. باز کردن در مرورگر**

```bash
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000/api
```

### 🔧 تنظیمات اتصال
برای تغییر آدرس Backend، فایل frontend/src/shared/services/httpService.js را ویرایش کنید:

```javascript
const BASE_URL = "http://localhost:5000/api"; // آدرس Backend
```
## 🌟 قابلیت‌های ویژه

**🎯 طراحی واکنش‌گرا**

* سایدبار جمع‌شو در موبایل
* جدول‌های اسکرول‌پذیر در دستگاه‌های کوچک
* مودال‌های ریسپانسیو

**🌙 حالت تاریک**

* ذخیره ترجیح کاربر در localStorage
* تطبیق با تنظیمات سیستم
* انتقال نرم بین حالت‌ها

**📊 جداول پیشرفته**

* قابلیت مرتب‌سازی
* Pagination (در صورت پیاده‌سازی در بک‌اند)
* فیلترهای پویا
* وضعیت‌های رنگی (success, danger, warning)

**🔔 سیستم نوتیفیکیشن**

* نمایش موفقیت/خطا
* مدت زمان قابل تنظیم
* موقعیت‌های مختلف

## 🔒 امنیت و اعتبارسنجی

**مدیریت دسترسی‌ها**

* بررسی احراز هویت در سطح Route
* بررسی نقش کاربر (Admin/Owner/Freelancer)
* بررسی وضعیت تأیید پروفایل

**اعتبارسنجی فرم‌ها**

* اعتبارسنجی سمت کلاینت با React Hook Form
* پیام‌های خطای فارسی
* اعتبارسنجی فیلدهای عددی و تاریخ

**مدیریت توکن**

* استفاده از HttpOnly Cookies
* Automatic token refresh با Axios Interceptors
* مدیریت session expiration


## 📱 وضعیت‌های کاربر و پروژه

**وضعیت‌های کاربر** 

```javascript
const userStatus = [
  { label: "غیر فعال", className: "badge--danger" },
  { label: "در انتظار بررسی", className: "badge--secondary" },
  { label: "فعال", className: "badge--success" },
];
```

**وضعیت‌های پروژه**

```javascript
const projectStatus = {
  OPEN: { label: "باز", className: "badge--success" },
  CLOSED: { label: "بسته", className: "badge--danger" },
};
```

**وضعیت‌های درخواست**

```javascript
const statusStyle = [
  { label: "رد شده", className: "badge--danger" },
  { label: "در انتظار تائید", className: "badge--secondary" },
  { label: "تائید شده", className: "badge--success" },
];
```


## 🎯 نکات فنی برجسته

**مدیریت State با React Query v5**

* مدیریت loading و error states
* Caching خودکار داده‌های سرور
* Prefetching و background updates
* Infinite scrolling (در صورت نیاز)

**تجربه کاربری پیشرفته**

* فرم‌های چند مرحله‌ای (Multi-step forms)
* تایمر ارسال مجدد کد تأیید با react-otp-input
* فیلترهای پویا با query-string
* انیمیشن‌های ظریف و transitions

**معماری Modern React**

* استفاده از React 19 features
* Separation of Concerns (SoC)
* Reusable components و custom hooks
* Services layer برای API calls با Axios



## 👨‍💻 توسعه‌دهندگان

### Frontend Developer
حامد اختری‌فر - Frontend Developer

[![GitHub Profile](https://img.shields.io/badge/👨‍💻_GitHub_Profile-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Hamed-Akhtari)

### Backend Developer
صاحب محمدی - FullStack Developer

[![GitHub Profile](https://img.shields.io/badge/👨‍💻_GitHub_Profile-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sahebmohammadi)

<div align="center">
  
⭐ اگر این پروژه را دوست داشتید، ستاره‌ای به آن بدهید! ⭐

</div>

