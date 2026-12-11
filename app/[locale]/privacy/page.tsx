import { getPageAlternates, indexableRobots } from "@/lib/seo"
import Link from "next/link"
import type { Metadata } from "next"
import { i18n, localeHomePath, type Locale } from "@/i18n/config"
import { LegalFooter } from "@/components/layout/legal-footer"

// Public pages are rendered at build time; account state is fetched client-side.
export function generateStaticParams() {
  return i18n.locales.map(locale => ({ locale }))
}

export const dynamic = "error"
export const dynamicParams = false

const copy = {
  en: {
    title: "Privacy Policy",
    intro: "MlloMail provides temporary email addresses and account-based mailbox features. This policy explains how information is handled when you use the service.",
    sections: [
      ["Information we process", "When you sign in with Google or GitHub, we receive basic account information such as your name, email address, profile image, and provider account identifier. We also process mailbox addresses, messages, service settings, session information, and basic security logs needed to operate the service."],
      ["How information is used", "We use this information only to authenticate you, provide and secure your account, deliver requested mailbox features, prevent abuse, diagnose failures, and maintain the service."],
      ["Google user data", "MlloMail requests only basic sign-in profile and email information. It does not request access to Gmail, Google Drive, contacts, calendars, or other Google account content. Google user data is not sold or used for advertising."],
      ["Storage and sharing", "Service data may be processed by infrastructure and authentication providers that are necessary to operate MlloMail. We do not sell personal information. Data is retained only as long as needed to provide the service, meet security requirements, or comply with applicable law."],
      ["Cookies and security", "MlloMail uses essential cookies or similar storage for authentication, language, theme, and security. We apply reasonable safeguards, but no Internet service can guarantee absolute security."],
      ["Your choices", "You may stop using the service at any time and revoke Google access from your Google Account. Requests concerning account information can be sent to the support address shown on the OAuth consent screen."],
      ["Changes", "We may update this policy when the service or legal requirements change. The effective date below identifies the latest revision."],
    ],
    effective: "Effective date: August 28, 2026",
    home: "Back to MlloMail",
  },
  "zh-CN": {
    title: "隐私政策",
    intro: "MlloMail 提供临时邮箱地址和基于账户的邮箱功能。本政策说明您使用本服务时，我们如何处理相关信息。",
    sections: [
      ["我们处理的信息", "当您使用 Google 或 GitHub 登录时，我们会接收姓名、电子邮箱地址、头像和服务商账户标识等基本账户信息。我们还会处理运行服务所需的邮箱地址、邮件、服务设置、会话信息和基本安全日志。"],
      ["信息用途", "这些信息仅用于身份验证、提供并保护您的账户、交付您请求的邮箱功能、防止滥用、排查故障和维护服务。"],
      ["Google 用户数据", "MlloMail 仅请求用于登录的基本个人资料和电子邮箱信息，不会请求访问 Gmail、Google Drive、通讯录、日历或其他 Google 账户内容。我们不会出售 Google 用户数据，也不会将其用于广告。"],
      ["存储与共享", "服务数据可能由运行 MlloMail 所必需的基础设施和身份验证服务商处理。我们不会出售个人信息。数据仅在提供服务、满足安全要求或遵守适用法律所需的期限内保留。"],
      ["Cookie 与安全", "MlloMail 使用必要的 Cookie 或类似存储来实现身份验证、语言、主题和安全功能。我们会采取合理保护措施，但任何互联网服务都无法保证绝对安全。"],
      ["您的选择", "您可以随时停止使用本服务，并在 Google 账户中撤销 Google 登录授权。与账户信息有关的请求，可以发送至 OAuth 同意屏幕中显示的支持邮箱。"],
      ["政策变更", "当服务或法律要求变化时，我们可能更新本政策。下方生效日期表示最近一次修订时间。"],
    ],
    effective: "生效日期：2026 年 8 月 28 日",
    home: "返回 MlloMail",
  },
  "zh-TW": {
    title: "隱私權政策",
    intro: "MlloMail 提供臨時電子郵件地址及帳戶相關的信箱功能。本政策說明您使用本服務時，我們如何處理相關資訊。",
    sections: [
      ["我們處理的資訊", "當您使用 Google 或 GitHub 登入時，我們會接收姓名、電子郵件地址、個人頭像與服務供應商帳戶識別碼等基本帳戶資訊。我們也會處理營運服務所需的信箱地址、郵件、服務設定、工作階段資訊與基本安全性日誌。"],
      ["資訊用途", "這些資訊僅用於驗證身分、提供並保護您的帳戶、提供您要求的信箱功能、防止濫用、排除故障與維護服務。"],
      ["Google 使用者資料", "MlloMail 僅要求登入所需的基本個人資料與電子郵件資訊，不會要求存取 Gmail、Google 雲端硬碟、聯絡人、日曆或其他 Google 帳戶內容。我們不會出售 Google 使用者資料，也不會將其用於廣告。"],
      ["儲存與共享", "服務資料可能由營運 MlloMail 所需的基礎設施與身分驗證服務供應商處理。我們不會出售個人資訊。資料只會在提供服務、符合安全要求或遵守適用法律所需的期間內保留。"],
      ["Cookie 與安全性", "MlloMail 使用必要的 Cookie 或類似儲存方式，以支援身分驗證、語言、主題與安全功能。我們採取合理的防護措施，但任何網路服務皆無法保證絕對安全。"],
      ["您的選擇", "您可隨時停止使用本服務，並在 Google 帳戶中撤銷 Google 登入授權。帳戶資訊相關的請求可寄至 OAuth 同意畫面所列的支援電子郵件地址。"],
      ["政策變更", "若服務或法律要求發生變化，我們可能更新本政策。下方的生效日期標示最近一次修訂。"],
    ],
    effective: "生效日期：2026 年 8 月 28 日",
    home: "返回 MlloMail",
  },
  ja: {
    title: "プライバシーポリシー",
    intro: "MlloMail は、一時的なメールアドレスとアカウントに紐づくメールボックス機能を提供します。本ポリシーでは、サービスの利用に伴う情報の取り扱いについて説明します。",
    sections: [
      ["取り扱う情報", "Google または GitHub でログインすると、氏名、メールアドレス、プロフィール画像、認証プロバイダーのアカウント識別子などの基本情報を受け取ります。また、サービスの運営に必要なメールボックスのアドレス、メール、サービス設定、セッション情報、基本的なセキュリティログを取り扱います。"],
      ["情報の利用目的", "これらの情報は、本人認証、アカウントの提供と保護、利用者が求めるメールボックス機能の提供、不正利用の防止、障害の調査、サービスの維持のためにのみ使用します。"],
      ["Google ユーザーデータ", "MlloMail が取得を求めるのは、ログインに必要な基本プロフィールとメールアドレスの情報のみです。Gmail、Google ドライブ、連絡先、カレンダー、その他の Google アカウント内のコンテンツへのアクセスは要求しません。Google ユーザーデータを販売したり、広告に利用したりすることはありません。"],
      ["保存と共有", "サービスデータは、MlloMail の運営に必要なインフラ事業者や認証事業者によって処理される場合があります。個人情報は販売しません。データは、サービスの提供、セキュリティ要件への対応、適用される法令の遵守に必要な期間に限り保持します。"],
      ["Cookie とセキュリティ", "MlloMail は、認証、言語、テーマ、セキュリティのために、必要な Cookie または同等の保存手段を使用します。合理的な保護措置を講じますが、どのインターネットサービスも完全な安全性を保証することはできません。"],
      ["利用者の選択", "サービスの利用はいつでも中止でき、Google アカウントから Google ログインのアクセス権を取り消せます。アカウント情報に関するご要望は、OAuth 同意画面に記載されたサポート用メールアドレスにお送りいただけます。"],
      ["ポリシーの変更", "サービスや法的要件の変更に伴い、本ポリシーを更新することがあります。以下の発効日は、最新の改定日を示します。"],
    ],
    effective: "発効日：2026 年 8 月 28 日",
    home: "MlloMail に戻る",
  },
  ko: {
    title: "개인정보처리방침",
    intro: "MlloMail은 임시 이메일 주소와 계정 기반의 메일함 기능을 제공합니다. 이 방침은 서비스 이용 시 정보를 어떻게 처리하는지 설명합니다.",
    sections: [
      ["처리하는 정보", "Google 또는 GitHub로 로그인하면 이름, 이메일 주소, 프로필 이미지, 인증 제공자의 계정 식별자 등 기본 계정 정보를 받습니다. 또한 서비스 운영에 필요한 메일함 주소, 메일, 서비스 설정, 세션 정보 및 기본 보안 로그를 처리합니다."],
      ["정보 이용 목적", "이 정보는 본인 인증, 계정 제공 및 보호, 요청한 메일함 기능 제공, 서비스 악용 방지, 장애 진단 및 서비스 유지에만 사용합니다."],
      ["Google 사용자 데이터", "MlloMail은 로그인에 필요한 기본 프로필 및 이메일 정보만 요청합니다. Gmail, Google Drive, 연락처, 캘린더 또는 기타 Google 계정 콘텐츠에 대한 접근 권한은 요청하지 않습니다. Google 사용자 데이터를 판매하거나 광고에 사용하지 않습니다."],
      ["저장 및 공유", "서비스 데이터는 MlloMail 운영에 필요한 인프라 및 인증 서비스 제공업체에서 처리할 수 있습니다. 개인정보는 판매하지 않습니다. 데이터는 서비스 제공, 보안 요건 충족 또는 관련 법령 준수에 필요한 기간 동안만 보관합니다."],
      ["쿠키 및 보안", "MlloMail은 인증, 언어, 테마 및 보안을 위해 필수 쿠키 또는 유사한 저장 방식을 사용합니다. 합리적인 보호 조치를 취하지만 어떤 인터넷 서비스도 절대적인 보안을 보장할 수는 없습니다."],
      ["사용자의 선택", "언제든지 서비스 이용을 중단하고 Google 계정에서 Google 로그인 접근 권한을 철회할 수 있습니다. 계정 정보에 관한 요청은 OAuth 동의 화면에 표시된 지원 이메일 주소로 보낼 수 있습니다."],
      ["방침 변경", "서비스나 법적 요구 사항이 변경되면 이 방침을 업데이트할 수 있습니다. 아래 시행일은 최근 개정일을 나타냅니다."],
    ],
    effective: "시행일: 2026년 8월 28일",
    home: "MlloMail로 돌아가기",
  },
} as const

function getCopy(locale: Locale) {
  return copy[locale]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const content = getCopy(locale as Locale)
  const alternates = getPageAlternates(locale as Locale, "/privacy")
  return {
    title: `${content.title} | MlloMail`,
    description: content.intro,
    alternates,
    robots: indexableRobots,
    openGraph: {
      type: "website",
      title: `${content.title} | MlloMail`,
      description: content.intro,
      siteName: "MlloMail",
      url: String(alternates.canonical),
    },
  }
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  const locale = rawLocale as Locale
  const content = getCopy(locale)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <main className="container mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <Link className="text-sm text-primary hover:underline" href={localeHomePath(locale)}>
          ← {content.home}
        </Link>
        <article className="mt-7 rounded-2xl border bg-background p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-bold tracking-tight">{content.title}</h1>
          <p className="mt-5 leading-7 text-muted-foreground">{content.intro}</p>
          <div className="mt-8 space-y-7">
            {content.sections.map(([title, body]) => (
              <section key={title}>
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-2 leading-7 text-muted-foreground">{body}</p>
              </section>
            ))}
          </div>
          <p className="mt-9 border-t pt-5 text-sm text-muted-foreground">{content.effective}</p>
        </article>
      </main>
      <LegalFooter locale={locale} />
    </div>
  )
}
