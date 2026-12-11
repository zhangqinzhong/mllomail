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
    title: "Terms of Service",
    intro: "These terms govern your access to and use of MlloMail. By using the service, you agree to these terms.",
    sections: [
      ["Service", "MlloMail provides temporary email addresses, message handling, sharing, and related account features. Features, retention periods, limits, and availability may change as the service evolves."],
      ["Acceptable use", "You must use MlloMail lawfully. You may not use the service to send spam, impersonate others, violate privacy or intellectual-property rights, distribute malware, evade platform safeguards, disrupt systems, or facilitate fraud or abuse."],
      ["Accounts", "You are responsible for activity under your account and for keeping access to your sign-in provider secure. You must provide accurate information and promptly notify the service operator if you suspect unauthorized account use."],
      ["Temporary data", "Temporary addresses and messages may expire or be deleted according to service settings. MlloMail is not an archival or backup service. You are responsible for saving any information you need to retain."],
      ["Availability", "The service is provided on an as-available basis. We may modify, suspend, limit, or discontinue functionality to maintain security, reliability, legal compliance, or operational viability."],
      ["Disclaimer and liability", "To the extent permitted by applicable law, the service is provided without warranties of uninterrupted operation or fitness for a particular purpose. MlloMail is not responsible for indirect losses resulting from service interruption, message delivery failure, or loss of temporary data."],
      ["Enforcement and changes", "Access may be limited or terminated for violations of these terms or risks to users and the service. We may update these terms, and the effective date below identifies the latest revision."],
    ],
    effective: "Effective date: August 28, 2026",
    home: "Back to MlloMail",
  },
  "zh-CN": {
    title: "服务条款",
    intro: "本条款适用于您对 MlloMail 的访问和使用。使用本服务即表示您同意遵守本条款。",
    sections: [
      ["服务内容", "MlloMail 提供临时邮箱地址、邮件处理、分享和相关账户功能。随着服务演进，功能、保留期限、使用限制和可用性可能发生变化。"],
      ["合理使用", "您必须合法使用 MlloMail。不得利用本服务发送垃圾信息、冒充他人、侵犯隐私或知识产权、传播恶意软件、规避平台保护措施、破坏系统，或协助欺诈及其他滥用行为。"],
      ["账户责任", "您应对自己账户下的活动负责，并妥善保护登录服务商的访问权限。您应提供准确信息；如怀疑账户被未授权使用，应及时通知服务运营方。"],
      ["临时数据", "临时地址和邮件可能根据服务设置过期或删除。MlloMail 不是归档或备份服务；您有责任保存需要长期保留的信息。"],
      ["服务可用性", "本服务按实际可用状态提供。为保障安全性、可靠性、法律合规或持续运营，我们可能修改、暂停、限制或停止部分功能。"],
      ["免责声明与责任限制", "在适用法律允许的范围内，我们不保证服务永不中断或适用于特定目的。对于服务中断、邮件投递失败或临时数据丢失造成的间接损失，MlloMail 不承担责任。"],
      ["执行与变更", "如果您违反本条款，或对用户和服务造成风险，我们可能限制或终止您的访问。我们可能更新本条款，下方生效日期表示最近一次修订时间。"],
    ],
    effective: "生效日期：2026 年 8 月 28 日",
    home: "返回 MlloMail",
  },
  "zh-TW": {
    title: "服務條款",
    intro: "本條款適用於您存取及使用 MlloMail。使用本服務即表示您同意本條款。",
    sections: [
      ["服務內容", "MlloMail 提供臨時電子郵件地址、郵件處理、分享與相關帳戶功能。功能、保留期限、限制與可用性可能隨服務調整而變更。"],
      ["合理使用", "您必須合法使用 MlloMail。不得利用本服務散發垃圾郵件、冒充他人、侵害隱私或智慧財產權、散布惡意軟體、規避平台防護措施、干擾系統，或協助詐欺及其他濫用行為。"],
      ["帳戶責任", "您應對自己帳戶下的活動負責，並妥善保護登入服務供應商的存取權限。您必須提供正確資訊，如懷疑帳戶遭未經授權使用，應儘速通知服務營運方。"],
      ["臨時資料", "臨時地址與郵件可能依服務設定到期或遭刪除。MlloMail 並非封存或備份服務。您應自行儲存需要保留的資訊。"],
      ["服務可用性", "本服務依實際可用狀態提供。為維持安全性、可靠性、法律合規或持續營運，我們可能修改、暫停、限制或停止部分功能。"],
      ["免責聲明及責任限制", "在適用法律允許的範圍內，我們不保證服務不中斷或適合特定用途。對於因服務中斷、郵件投遞失敗或臨時資料遺失而造成的間接損失，MlloMail 不承擔責任。"],
      ["條款執行與變更", "若您違反本條款，或對使用者及服務造成風險，我們可能限制或終止您的存取權限。我們可能更新本條款，下方的生效日期標示最近一次修訂。"],
    ],
    effective: "生效日期：2026 年 8 月 28 日",
    home: "返回 MlloMail",
  },
  ja: {
    title: "利用規約",
    intro: "本規約は、MlloMail へのアクセスと利用に適用されます。本サービスを利用することで、本規約に同意したものとします。",
    sections: [
      ["サービスの内容", "MlloMail は、一時的なメールアドレス、メールの処理、共有、関連するアカウント機能を提供します。機能、保存期間、利用制限、提供状況は、サービスの変更に伴い変わることがあります。"],
      ["適正な利用", "MlloMail は法令に従って利用してください。迷惑メールの送信、なりすまし、プライバシーや知的財産権の侵害、マルウェアの配布、プラットフォームの保護措置の回避、システムの妨害、詐欺やその他の不正行為への加担に、本サービスを利用してはなりません。"],
      ["アカウントの管理", "利用者は、自分のアカウントで行われた活動に責任を持ち、認証事業者のアカウントへのアクセスを安全に管理してください。正確な情報を提供し、アカウントの不正利用が疑われる場合は速やかにサービス運営者に通知してください。"],
      ["一時データ", "一時アドレスやメールは、サービス設定に応じて期限切れになったり、削除されたりすることがあります。MlloMail はアーカイブやバックアップのためのサービスではありません。必要な情報は利用者ご自身で保存してください。"],
      ["サービスの提供状況", "本サービスは提供可能な状態で提供されます。安全性や信頼性の維持、法令遵守、運営の継続のため、機能を変更、停止、制限、または終了することがあります。"],
      ["免責および責任の制限", "適用される法令で認められる範囲において、サービスが中断なく動作することや、特定の目的に適合することは保証しません。サービスの中断、メール配信の失敗、一時データの消失により生じた間接的な損失について、MlloMail は責任を負いません。"],
      ["規約の適用と変更", "本規約に違反した場合、または利用者やサービスに危険が及ぶ場合は、アクセスを制限または終了することがあります。本規約は更新される場合があり、以下の発効日は最新の改定日を示します。"],
    ],
    effective: "発効日：2026 年 8 月 28 日",
    home: "MlloMail に戻る",
  },
  ko: {
    title: "서비스 이용약관",
    intro: "이 약관은 MlloMail에 접속하고 서비스를 이용하는 데 적용됩니다. 서비스를 이용하면 이 약관에 동의하는 것으로 봅니다.",
    sections: [
      ["서비스 내용", "MlloMail은 임시 이메일 주소, 메일 처리, 공유 및 관련 계정 기능을 제공합니다. 기능, 보관 기간, 이용 한도, 제공 여부는 서비스가 변경됨에 따라 달라질 수 있습니다."],
      ["허용되는 이용", "MlloMail은 관련 법령에 따라 이용해야 합니다. 스팸 전송, 타인 사칭, 개인정보 또는 지식재산권 침해, 악성 소프트웨어 유포, 플랫폼 보호 조치 우회, 시스템 방해, 사기 또는 기타 악용 행위에 서비스를 이용해서는 안 됩니다."],
      ["계정 관리", "사용자는 자신의 계정에서 이루어지는 활동에 책임을 지며 로그인 제공업체 계정의 접근 권한을 안전하게 관리해야 합니다. 정확한 정보를 제공해야 하며, 계정의 무단 사용이 의심되면 서비스 운영자에게 즉시 알려야 합니다."],
      ["임시 데이터", "임시 주소와 메일은 서비스 설정에 따라 만료되거나 삭제될 수 있습니다. MlloMail은 보관 또는 백업 서비스가 아닙니다. 보존이 필요한 정보는 사용자가 직접 저장해야 합니다."],
      ["서비스 가용성", "서비스는 이용 가능한 상태로 제공됩니다. 보안과 안정성을 유지하거나 법적 의무를 준수하고 운영을 지속하기 위해 기능을 변경, 일시 중단, 제한 또는 종료할 수 있습니다."],
      ["면책 및 책임 제한", "관련 법령이 허용하는 범위에서 서비스가 중단 없이 운영되거나 특정 목적에 적합함을 보증하지 않습니다. 서비스 중단, 메일 전송 실패 또는 임시 데이터 손실로 인한 간접 손해에 대해 MlloMail은 책임을 지지 않습니다."],
      ["약관 집행 및 변경", "약관을 위반하거나 이용자 및 서비스에 위험을 초래하는 경우 접속을 제한하거나 종료할 수 있습니다. 이 약관은 업데이트될 수 있으며 아래 시행일은 최근 개정일을 나타냅니다."],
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
  const alternates = getPageAlternates(locale as Locale, "/terms")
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

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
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
