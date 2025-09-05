"use client";

import { useState, useEffect } from "react";

interface Comment {
  id: string;
  username: string;
  text: string;
  isHighlighted?: boolean;
}

interface BreakoffMessage {
  id: string;
  username: string;
  text: string;
  timestamp: Date;
}

interface JoinRequest {
  id: string;
  username: string;
  reason?: string;
}

interface BreakoffSession {
  id: string;
  participants: string[];
  messages: BreakoffMessage[];
  joinRequests: JoinRequest[];
  isActive: boolean;
  lastActivity: Date;
}

export default function BreakoffFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showNotification, setShowNotification] = useState(false);
  const [breakoffSession, setBreakoffSession] =
    useState<BreakoffSession | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const comments: Comment[] = [
    {
      id: "1",
      username: "John_Thoughtful",
      text: "People are busier and have less time for themselves, let alone building deep connections with others.",
    },
    {
      id: "2",
      username: "Susan_Wise",
      text: "I think there are too many weirdos out there. Every guy I talk to ends up having shallow conversations and unrealistic standards.",
      isHighlighted: currentStep === 1,
    },
    {
      id: "3",
      username: "Mike_Realist",
      text: "Social media has made everyone think they deserve perfection instead of appreciating genuine connection.",
    },
  ];

  useEffect(() => {
    if (currentStep === 2) {
      setTimeout(() => setShowNotification(true), 1000);
    }
    if (currentStep === 3) {
      setBreakoffSession({
        id: "session-1",
        participants: ["Alex_Curious", "Susan_Wise"],
        messages: [
          {
            id: "1",
            username: "Alex",
            text: "What do you mean by unrealistic standards exactly?",
            timestamp: new Date(),
          },
          {
            id: "2",
            username: "Susan",
            text: "Like expecting someone to be perfect in every area - looks, career, hobbies, personality...",
            timestamp: new Date(),
          },
          {
            id: "3",
            username: "Alex",
            text: "That's exactly what I meant! People have these impossible checklists now.",
            timestamp: new Date(),
          },
        ],
        joinRequests: [{ id: "1", username: "Mike_Realist" }],
        isActive: true,
        lastActivity: new Date(),
      });
      setTimeout(() => setIsTyping(true), 2000);
    }
  }, [currentStep]);

  const handleAcceptBreakoff = () => {
    setShowNotification(false);
    setCurrentStep(3);
  };

  const handleDeclineBreakoff = () => {
    setShowNotification(false);
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Breakoff Experience Flow
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Where meaningful conversations spark
          </p>

          {/* Step Navigation */}
          <div className="flex justify-center space-x-4 mb-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="px-4 py-2 bg-gray-900 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
            >
              ← Previous
            </button>
            <span className="px-4 py-2 bg-white border border-gray-300 text-gray-900 font-semibold">
              Step {currentStep} of 4
            </span>
            <button
              onClick={nextStep}
              disabled={currentStep === 4}
              className="px-4 py-2 bg-gray-900 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Notification Overlay */}
        {showNotification && (
          <div className="fixed top-4 right-4 z-50 animate-slide-in">
            <div className="bg-white border border-gray-300 p-4 shadow-lg max-w-sm">
              <div className="font-bold text-gray-900 mb-2">
                Breakoff Request
              </div>
              <div className="text-sm text-gray-700 mb-2">
                <strong>Alex_Curious</strong> wants to explore your thoughts on
                dating standards deeper
              </div>
              <div className="text-xs text-gray-500 mb-3 italic">
                &quot;I think there are too many weirdos out there...&quot;
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={handleAcceptBreakoff}
                  className="px-3 py-1 bg-gray-900 text-white text-sm hover:bg-gray-700 transition-colors"
                >
                  Accept
                </button>
                <button
                  onClick={handleDeclineBreakoff}
                  className="px-3 py-1 bg-gray-300 text-gray-700 text-sm hover:bg-gray-400 transition-colors"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Flow Steps */}
        <div className="space-y-8">
          {/* Step 1 */}
          {currentStep >= 1 && (
            <div className="bg-white border border-gray-200 p-6 shadow-sm relative">
              <div className="absolute -top-3 left-6 bg-gray-900 text-white w-6 h-6 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Initial Comment Discovery
              </h2>
              <p className="text-gray-600 mb-6">
                User A sees an interesting comment from User B and wants to{" "}
                <span className="text-gray-900 font-semibold">
                  explore the topic deeper
                </span>
                . They hover over the comment and see the breakoff option
                appear.
              </p>

              <div className="max-w-md mx-auto">
                <PhoneMockup>
                  <div className="text-center text-gray-900 font-bold mb-4">
                    Why is dating harder today?
                  </div>

                  {comments.map((comment) => (
                    <CommentComponent
                      key={comment.id}
                      comment={comment}
                      showBreakoff={comment.isHighlighted && currentStep === 1}
                    />
                  ))}
                </PhoneMockup>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {currentStep >= 2 && (
            <div className="bg-white border border-gray-200 p-6 shadow-sm relative">
              <div className="absolute -top-3 left-6 bg-gray-900 text-white w-6 h-6 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Breakoff Request Sent
              </h2>
              <p className="text-gray-600 mb-6">
                User A clicks &quot;Break off&quot; and a{" "}
                <span className="text-gray-900 font-semibold">
                  notification is sent to User B
                </span>{" "}
                with context about what sparked the request. User B can see a
                preview of the conversation topic.
              </p>
              <div className="text-center">
                <div className="inline-block text-gray-900 bg-gray-100 border border-gray-300 p-4 text-sm">
                  Notification sent to Susan_Wise...
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {currentStep >= 3 && (
            <div className="bg-white border border-gray-200 p-6 shadow-sm relative">
              <div className="absolute -top-3 left-6 bg-gray-900 text-white w-6 h-6 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Breakoff Session Active
              </h2>
              <p className="text-gray-600 mb-6">
                Once accepted, a{" "}
                <span className="text-gray-900 font-semibold">
                  side conversation opens
                </span>
                . Other users can see there&apos;s an active breakoff happening
                and can request to join (max 5 people total).
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PhoneMockup>
                  <div className="text-center text-gray-900 font-bold mb-4">
                    Why is dating harder today?
                  </div>

                  <CommentComponent comment={comments[0]} />

                  <div className="bg-gray-50 border border-gray-200 p-3 my-3">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700 font-semibold">
                        2 people in breakoff
                      </span>
                      <button className="px-2 py-1 bg-gray-200 text-gray-700 text-xs hover:bg-gray-300 transition-colors">
                        Request to join
                      </button>
                    </div>
                    <div className="space-y-1 text-xs text-gray-800">
                      <div>
                        Susan: What do you mean by unrealistic standards?
                      </div>
                      <div>
                        Alex: Like expecting perfection in every area...
                      </div>
                      <div>Susan: That&apos;s exactly what I meant!</div>
                    </div>
                  </div>
                </PhoneMockup>

                <PhoneMockup>
                  <BreakoffSidebar
                    session={breakoffSession}
                    isTyping={isTyping}
                  />
                </PhoneMockup>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {currentStep >= 4 && (
            <div className="bg-white border border-gray-200 p-6 shadow-sm relative">
              <div className="absolute -top-3 left-6 bg-gray-900 text-white w-6 h-6 flex items-center justify-center font-bold text-sm">
                4
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Auto-Kick for Inactivity
              </h2>
              <p className="text-gray-600 mb-6">
                If someone is{" "}
                <span className="text-gray-900 font-semibold">
                  inactive for 5+ minutes
                </span>
                , they&apos;re automatically removed to keep the conversation
                flowing and allow others to join.
              </p>

              <div className="max-w-md mx-auto">
                <PhoneMockup>
                  <BreakoffSidebar
                    session={{
                      ...breakoffSession!,
                      participants: ["Alex_Curious", "Mike_Realist"],
                      messages: [
                        ...breakoffSession!.messages,
                        {
                          id: "4",
                          username: "System",
                          text: "Susan was removed due to inactivity",
                          timestamp: new Date(),
                        },
                        {
                          id: "5",
                          username: "Mike",
                          text: "Just joined! I think social media plays a huge role in this...",
                          timestamp: new Date(),
                        },
                      ],
                    }}
                    showInactivityMessage
                  />
                </PhoneMockup>
              </div>
            </div>
          )}
        </div>

        {/* Key Features Summary */}
        <div className="mt-12 bg-gray-50 border border-gray-200 p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Key UX Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              title="Visual Indicators"
              features={[
                "Clean icons for active breakoffs",
                "Subtle highlighting for active discussions",
                "Clear participant count display",
                "Minimal visual design throughout",
              ]}
            />

            <FeatureCard
              title="Smart Participant Management"
              features={[
                "Max 5 people per breakoff",
                "Auto-kick after 5min inactivity",
                "Join requests need approval",
                "Real-time participant count",
              ]}
            />

            <FeatureCard
              title="Public Transparency"
              features={[
                "Last 3 messages visible to everyone",
                "Activity indicators and participant count",
                "Join request system for interested users",
                "Typing indicators for engagement",
              ]}
            />

            <FeatureCard
              title="Real-time Features"
              features={[
                "Live typing indicators",
                "Instant notifications for requests",
                "Real-time join/leave updates",
                "Activity-based auto-moderation",
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Component: Phone Mockup
function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-sm mx-auto bg-gray-900 p-4 shadow-lg">
      <div className="bg-white h-96 p-4 overflow-y-auto relative">
        {children}
      </div>
    </div>
  );
}

// Component: Comment
function CommentComponent({
  comment,
  showBreakoff = false,
}: {
  comment: Comment;
  showBreakoff?: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`border-l-2 p-3 mb-3 relative transition-all duration-300 ${
        comment.isHighlighted
          ? "border-gray-900 bg-gray-50 animate-pulse"
          : "border-gray-300 bg-gray-50"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-gray-900 font-bold text-xs mb-1">
        {comment.username}
      </div>
      <div className="text-gray-700 text-sm">{comment.text}</div>

      {(showBreakoff || isHovered) && (
        <button className="absolute top-2 right-2 bg-gray-900 text-white px-2 py-1 text-xs hover:bg-gray-700 transition-colors">
          Break off
        </button>
      )}
    </div>
  );
}

// Component: Breakoff Sidebar
function BreakoffSidebar({
  session,
  isTyping = false,
  showInactivityMessage = false,
}: {
  session: BreakoffSession | null;
  isTyping?: boolean;
  showInactivityMessage?: boolean;
}) {
  if (!session) return null;

  return (
    <div className="h-full">
      <div className="bg-gray-50 border-l-2 border-gray-300 p-3 h-full">
        <div className="flex items-center text-gray-900 font-bold text-sm mb-3">
          Breakoff Chat ({session.participants.length}/5)
        </div>

        <div className="bg-white border border-gray-200 p-2 h-48 overflow-y-auto mb-3">
          {session.messages.map((message) => (
            <div
              key={message.id}
              className={`p-2 mb-2 text-xs ${
                message.username === "System"
                  ? "bg-red-100 text-red-600 text-center italic"
                  : "bg-gray-50 border border-gray-200"
              }`}
            >
              <div>
                {message.username !== "System" && (
                  <strong className="text-gray-900">{message.username}:</strong>
                )}{" "}
                <div className="text-gray-700">{message.text}</div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center text-gray-600 text-xs italic">
              Susan is typing
              <div className="flex ml-2">
                <div className="w-1 h-1 bg-gray-500 mx-px animate-bounce"></div>
                <div
                  className="w-1 h-1 bg-gray-500 mx-px animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-1 h-1 bg-gray-500 mx-px animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {session.joinRequests.length > 0 && (
          <div className="bg-gray-100 border border-gray-200 p-2">
            <div className="text-xs text-gray-700 font-semibold mb-1">
              Join Requests:
            </div>
            {session.joinRequests.map((request) => (
              <div
                key={request.id}
                className="flex justify-between items-center text-xs"
              >
                <span>{request.username}</span>
                <div className="space-x-1">
                  <button className="bg-gray-900 text-white px-2 py-1 text-xs">
                    ✓
                  </button>
                  <button className="bg-gray-400 text-white px-2 py-1 text-xs">
                    ✗
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showInactivityMessage && (
          <div className="bg-green-100 border border-green-300 p-2 text-xs text-green-700 text-center mt-2">
            Spot opened! Others can now request to join.
          </div>
        )}
      </div>
    </div>
  );
}

// Component: Feature Card
function FeatureCard({
  title,
  features,
}: {
  title: string;
  features: string[];
}) {
  return (
    <div className="bg-white border border-gray-200 p-4">
      <h3 className="text-gray-900 font-bold mb-3">{title}</h3>
      <ul className="space-y-1">
        {features.map((feature, index) => (
          <li key={index} className="text-gray-600 text-sm flex items-start">
            <span className="text-gray-400 mr-2">•</span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
