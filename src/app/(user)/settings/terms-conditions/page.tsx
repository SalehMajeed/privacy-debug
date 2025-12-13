// app/terms/page.tsx  (ya app/terms-and-conditions/page.tsx)

import {
  Gavel,
  UserCheck,
  Shield,
  Copyright,
  Ban,
  AlertTriangle,
  Database,
  WifiOff,
  Lock,
  UserX,
  RefreshCw,
  Mail,
} from 'lucide-react';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-2xl mx-auto px-6 py-10">
          <div className="flex items-center gap-3 mb-2">
            <Gavel className="w-8 h-8 text-indigo-500" />
            <h1 className="text-2xl font-bold">Terms & Conditions</h1>
          </div>
          <p className="text-sm text-gray-400">
            {/* Last updated: <span className="text-gray-300">December 12, 2025</span> */}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            By using this app, you agree to these terms.
          </p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Intro Card */}
        <div className="bg-[#0d0d0d] rounded-2xl p-6 border border-gray-800 mb-10">
          <p className="text-gray-300 leading-relaxed">
            Welcome! These Terms govern your use of our social media platform. Please read them carefully.
          </p>
        </div>

        {/* All 11 Sections */}
        <div className="space-y-6">
          <Section
            icon={<UserCheck className="w-6 h-6 text-purple-500" />}
            title="1. User Eligibility"
            content="You must be at least 18 years old to use this app. By creating an account, you confirm you meet this requirement."
          />

          <Section
            icon={<Shield className="w-6 h-6 text-blue-500" />}
            title="2. User Responsibility"
            items={[
              "All content you post or upload",
              "Following copyright laws and community guidelines",
              "Keeping your account login secure",
            ]}
          />

          <Section
            icon={<Copyright className="w-6 h-6 text-orange-500" />}
            title="3. Copyright & Audio Content"
            content={
              <>
                <p className="mb-3">When you upload music, videos, or any media:</p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• You confirm you own or have rights to use it</li>
                  <li>• All copyright claims are your responsibility</li>
                </ul>
                <p className="text-orange-500 font-medium mt-4 text-sm">
                  Valid DMCA notice → Immediate content removal
                </p>
              </>
            }
          />

          <Section
            icon={<Ban className="w-6 h-6 text-red-500" />}
            title="4. Prohibited Activities"
            content="You agree NOT to:"
            items={[
              "Upload illegal, abusive, hateful, or stolen content",
              "Harass, bully, threaten, or scam other users",
              "Spam, hack, or interfere with the platform",
              "Impersonate others or create fake accounts",
            ]}
          />

          <Section
            icon={<AlertTriangle className="w-6 h-6 text-yellow-500" />}
            title="5. Content & Account Removal"
            content="We can remove any content or suspend/terminate accounts that violate these terms — without prior warning."
          />

          <Section
            icon={<Database className="w-6 h-6 text-green-500" />}
            title="6. Data Usage"
            content="We may use anonymized data to improve features, performance, and your experience."
          />

          <Section
            icon={<WifiOff className="w-6 h-6 text-gray-400" />}
            title="7. Service Availability"
            content="We don't guarantee 24/7 uptime. We may modify, pause, or discontinue features at any time."
          />

          <Section
            icon={<Lock className="w-6 h-6 text-red-600" />}
            title="8. Limitation of Liability"
            content="We are not responsible for:"
            items={[
              "Content posted by users",
              "Data loss or technical issues",
              "Disputes between users and copyright holders",
            ]}
          />

          <Section
            icon={<UserX className="w-6 h-6 text-red-500" />}
            title="9. Termination"
            content="We can suspend or permanently ban accounts for repeated or serious violations."
          />

          <Section
            icon={<RefreshCw className="w-6 h-6 text-yellow-500" />}
            title="10. Changes to Terms"
            content="We may update these terms anytime. Continued use after changes means you accept the new terms."
          />

          <Section
            icon={<Mail className="w-6 h-6 text-pink-500" />}
            title="11. Contact Us"
            content={
              <a
                href="mailto:hithoy.help@gmail.com"
                className="inline-block mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium transition-colors"
              >
                hithoy.help@gmail.com
              </a>
            }
          />
        </div>

        {/* <p className="text-center text-xs text-gray-600 pt-16">
          Thank you for being part of our community
        </p> */}
      </main>
    </div>
  );
}

// Reusable Section Component – TypeScript safe & clean
function Section({
  icon,
  title,
  content,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  content?: React.ReactNode;
  items?: string[];
}) {
  return (
    <div className="bg-[#0d0d0d] rounded-2xl p-6 border border-gray-800">
      <div className="flex gap-4">
        <div className="mt-0.5 flex-shrink-0">{icon}</div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-4">{title}</h2>

          {content && (
            <div className="text-sm text-gray-400 leading-relaxed">
              {content}
            </div>
          )}

          {items && (
            <ul className="space-y-2 text-sm text-gray-400 mt-4">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-red-500 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}