// app/privacy-policy/page.tsx  (ab 10 sections ke saath + Delete Account Delete with Popup)

"use client";

import { useState } from 'react';
import { Shield, UserCheck, Database, Copyright, Share2, Lock, UserX, RefreshCw, Mail, AlertCircle, X, Trash2 } from 'lucide-react';

export default function PrivacyPolicy() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");

  const reasons = [
    "I am not using the app",
    "I have another account",
    "Too many notifications",
    "Privacy concerns",
    "Other reasons"
  ];

  return (
    <>
      <div className="min-h-screen bg-black text-white">
        {/* Header */}
        <div className="border-b border-gray-800">
          <div className="max-w-2xl mx-auto px-6 py-10">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-indigo-500" />
              <h1 className="text-2xl font-bold">Privacy Policy</h1>
            </div>
            <p className="text-sm text-gray-400">
              {/* Last updated: <span className="text-gray-300">December 12, 2025</span> */}
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-8 space-y-10">
          {/* Intro */}
          <div className="bg-[#0d0d0d] rounded-2xl p-6 border border-gray-800">
            <p className="text-gray-300 leading-relaxed">
              We value your privacy very seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our social media application.
            </p>
          </div>

          {/* All 10 Sections */}
          <div className="space-y-6">
            <Section icon={<UserCheck className="w-6 h-6 text-indigo-500" />} title="1. Information We Collect"
              items={["Name, username, and email address", "Profile photo and content you upload (photos, videos, audio)", "Device information and basic usage data", "Messages and interactions (likes, comments, follows)"]} />

            <Section icon={<Database className="w-6 h-6 text-green-500" />} title="2. How We Use Your Information"
              items={["Provide and improve our services", "Personalize your experience", "Maintain security and prevent misuse", "Analyze performance and develop new features"]} />

            <Section icon={<Copyright className="w-6 h-6 text-purple-500" />} title="3. User Content"
              content="Any content you upload remains your property. You are solely responsible for the content you post." />

            <Section icon={<Copyright className="w-6 h-6 text-orange-500" />} title="4. Copyright & Audio Content"
              content={<><p className="mb-3">You are fully responsible for any copyrighted material.</p><p>We are not liable for user copyright violations.</p><p className="text-orange-500 text-sm font-medium mt-3">Valid complaint → Immediate removal</p></>} />

            <Section icon={<Share2 className="w-6 h-6 text-blue-500" />} title="5. Data Sharing"
              content={<><p className="text-green-500 font-semibold">We NEVER sell your data.</p><p className="text-gray-400 mt-2">Shared only for:</p><div className="text-sm text-gray-500 space-y-1 mt-2">• Legal requirements<br />• Platform & user safety<br />• Trusted service providers</div></>} />

            <Section icon={<Lock className="w-6 h-6 text-red-500" />} title="6. Data Security"
              content="We use bank-level encryption and security measures. No system is 100% secure, but we do our best." />

            <Section icon={<UserX className="w-6 h-6 text-teal-500" />} title="7. Your Rights"
              items={["Edit or delete your account anytime", "Request complete data removal", "Contact us for privacy concerns"]} />

            <Section icon={<RefreshCw className="w-6 h-6 text-yellow-500" />} title="8. Changes to Policy"
              content="We may update this policy anytime. By continuing to use the app after changes, you accept the updated policy." />

            <Section icon={<Mail className="w-6 h-6 text-pink-500" />} title="9. Contact Us"
              content={<a href="mailto:hithoy.help@gmail.com" className="inline-block mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-medium transition">
                hithoy.help@gmail.com
              </a>} />

            {/* NEW: 10. Delete Your Account */}
            <div className="bg-[#0d0d0d] rounded-2xl p-6 border border-red-900">
              <div className="flex gap-4">
                <div className="mt-0.5">
                  <Trash2 className="w-6 h-6 text-red-500" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold mb-4 text-red-500">10. Delete Your Account</h2>
                  <p className="text-sm text-gray-400 mb-5">
                    Your account will be reviewed by admin. After you request deletion, your account will be <span className="text-red-400 font-medium">permanently removed within 15 days</span>.
                  </p>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="w-full py-4 bg-red-500 hover:bg-red-600 rounded-2xl font-medium transition"
                  >
                    Delete My Account
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* <p className="text-center text-xs text-gray-600 pt-12">
            Continued use after updates = acceptance of new terms
          </p> */}
        </div>
      </div>

      {/* DELETE ACCOUNT POPUP MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0d0d0d] border border-gray-800 rounded-3xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-red-500 flex items-center gap-2">
                <AlertCircle className="w-7 h-7" />
                Delete Account Permanently?
              </h3>
              <button onClick={() => setShowDeleteModal(false)} className="p-2 hover:bg-gray-800 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-gray-400 mb-6">
              This action <strong className="text-red-500">cannot be undone</strong>. All your posts, followers, messages and data will be permanently deleted after 15 days.
            </p>

            <div className="mb-6">
              <p className="font-medium text-gray-300 mb-4">Why are you leaving?</p>
              <div className="space-y-3">
                {reasons.map((reason) => (
                  <label key={reason} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-800 cursor-pointer transition">
                    <input
                      type="radio"
                      name="reason"
                      value={reason}
                      checked={selectedReason === reason}
                      onChange={(e) => setSelectedReason(e.target.value)}
                      className="w-5 h-5 text-indigo-500"
                    />
                    <span className="text-sm text-gray-300">{reason}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl font-medium transition"
              >
                Cancel
              </button>
              <button
                disabled={!selectedReason}
                onClick={() => {
                  alert("Delete request sent! Your account will be deleted in 15 days.");
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-medium transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Reusable Section Component
function Section({ icon, title, items, content }: { icon: React.ReactNode; title: string; items?: string[]; content?: React.ReactNode }) {
  return (
    <div className="bg-[#0d0d0d] rounded-2xl p-6 border border-gray-800">
      <div className="flex gap-4">
        <div className="mt-0.5">{icon}</div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-4">{title}</h2>
          {items ? (
            <ul className="space-y-3 text-gray-400 text-sm">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-gray-400 leading-relaxed">{content}</div>
          )}
        </div>
      </div>
    </div>
  );
}