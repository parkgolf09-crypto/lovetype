import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../love-test/context/LanguageContext';

const KO = [
  ['privacy_s1_title', '1. 수집하는 개인정보', '본 서비스는 이름, 연락처, 이메일 등 직접적인 개인정보를 수집하지 않습니다. 수집되는 정보는 다음과 같습니다.\n- 테스트 응답 데이터(연애 성향 관련 선택 답변)\n- 기기 내 저장 정보(프리미엄 구매 여부, 구매 주문 ID)\n- AI 분석 제공을 위해 유형 코드·유형명·분석 문구가 Supabase 서버로 전송됩니다.'],
  ['privacy_s2_title', '2. 개인정보 이용 목적', '테스트 응답 데이터는 연애 유형 분석 및 AI 심층 분석·궁합 분석·상담 챗봇 응답 생성 목적으로만 사용됩니다. 마케팅, 광고, 제3자 제공 목적으로 사용하지 않습니다.'],
  ['privacy_s3_title', '3. 개인정보 보유 및 이용 기간', '테스트 응답 데이터는 분석 제공 목적으로 처리되며, 프리미엄 구매 시에는 주문 ID가 기기에 보관되어 프리미엄 기능 이용 확인에 사용됩니다. 별도의 회원 DB에 개인정보를 저장하지 않습니다.'],
  ['privacy_s4_title', '4. 제3자 제공 및 처리 위탁', '본 서비스는 개인정보를 제3자에게 판매·제공하지 않습니다. AI 분석 기능 제공을 위해 Supabase(데이터베이스·Edge Function)와 토스(인앱 결제 처리)를 이용하며, 각 사업자의 개인정보 처리방침이 적용됩니다.'],
  ['privacy_s5_title', '5. 개인정보 파기', '기기 내 저장 정보는 사용자가 앱 데이터를 삭제하거나 기기를 변경하면 삭제됩니다. 서버에 별도 저장되는 개인정보는 없습니다.'],
  ['privacy_s6_title', '6. 이용자의 권리', '사용자는 언제든지 앱 데이터 삭제를 통해 저장된 정보를 삭제할 수 있으며, 개인정보 관련 문의는 아래 이메일로 접수할 수 있습니다.'],
  ['privacy_s7_title', '7. 아동의 개인정보', '본 서비스는 만 14세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다.'],
  ['privacy_s8_title', '8. 개인정보 보호책임자', '개인정보 처리에 관한 문의사항은 아래로 연락해 주세요.\n📧 kimfaraim@gmail.com'],
] as const;

const EN = [
  ['privacy_s1_title', '1. Information We Collect', 'This service does not collect direct personal information such as name, contact, or email. The following data is processed:\n- Test response data (love-style choices)\n- On-device stored data (premium purchase status, order ID)\n- Type code, type name, and analysis text are sent to Supabase servers to provide AI analysis.'],
  ['privacy_s2_title', '2. Purpose of Use', 'Test response data is used solely to provide love-type analysis and AI deep analysis, compatibility analysis, and counseling chatbot responses. It is not used for marketing, advertising, or third-party provision.'],
  ['privacy_s3_title', '3. Retention Period', 'Test response data is processed only for analysis delivery. For premium purchases, the order ID is stored on your device to verify premium access. No personal data is stored in a member database.'],
  ['privacy_s4_title', '4. Third-Party Provision & Processors', 'We do not sell or provide personal information to third parties. We use Supabase (database & Edge Functions) for AI analysis and Toss for in-app payment processing; their privacy policies apply.'],
  ['privacy_s5_title', '5. Data Deletion', 'On-device stored data is deleted when you clear app data or change devices. No personal data is stored on our servers.'],
  ['privacy_s6_title', '6. User Rights', 'You may delete stored data at any time by clearing app data, and may contact us for privacy inquiries at the email below.'],
  ['privacy_s7_title', '7. Children\'s Privacy', 'This service does not knowingly collect personal information from children under 14.'],
  ['privacy_s8_title', '8. Privacy Contact', 'For questions about personal information, contact us at:\n📧 kimfaraim@gmail.com'],
] as const;

const Privacy: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const sections = language === 'en' ? EN : KO;
  const title = language === 'en' ? 'Privacy Policy' : '개인정보처리방침';

  return (
    <div className="min-h-[100svh] bg-background text-foreground">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-16">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition mb-8"
        >
          <ArrowLeft size={18} />
          {language === 'en' ? 'Back' : '뒤로가기'}
        </button>

        <h1 className="text-2xl md:text-3xl font-bold mb-8">🔒 {title}</h1>

        <div className="space-y-6 text-sm md:text-base leading-relaxed text-muted-foreground whitespace-pre-line">
          {sections.map(([key, heading, body]) => (
            <section key={key}>
              <h2 className="text-lg font-bold text-foreground mb-2">{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Privacy;
