import { useId, useState } from "react";
import PhoneFrame from "./PhoneFrame.jsx";

const ratingLevels = ["Exceptional", "Highly Effective", "Successful"];

function screenPalette(variant) {
  return variant === "wireframe"
    ? {
        text: "text-slate-800",
        muted: "text-slate-600",
        card: "border border-slate-300 bg-white",
        action: "border border-slate-400 bg-slate-200 text-slate-800",
      }
    : {
        text: "text-[#0F172A]",
        muted: "text-slate-600",
        card: "rounded-2xl border border-slate-100 bg-white shadow-sm",
        action: "bg-[#0F766E] text-white shadow-sm",
      };
}

function ScreenHeader({ variant, eyebrow, title, description }) {
  const palette = screenPalette(variant);
  return (
    <header className="mb-4">
      {eyebrow && (
        <p className={`mb-1 text-[10px] font-semibold uppercase tracking-[.13em] ${palette.muted}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-xl font-bold leading-tight tracking-tight ${palette.text}`}>{title}</h2>
      {description && <p className={`mt-1 text-xs leading-relaxed ${palette.muted}`}>{description}</p>}
    </header>
  );
}

function ScreenCard({ variant, children, className = "" }) {
  const palette = screenPalette(variant);
  return <div className={`${palette.card} p-3 ${className}`}>{children}</div>;
}

function ActionButton({ variant, children, onClick, secondary = false, disabled = false, className = "" }) {
  const palette = screenPalette(variant);
  const style = secondary
    ? variant === "wireframe"
      ? "border border-slate-300 bg-white text-slate-700"
      : "border border-slate-200 bg-white text-[#0F766E]"
    : palette.action;

  return (
    <button
      className={`flex min-h-11 items-center justify-center rounded-xl px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-100 ${style} ${className}`}
      type="button"
      onClick={onClick}
      disabled={disabled || !onClick}
    >
      {children}
    </button>
  );
}

function Field({ variant, label, placeholder, multiline = false }) {
  const palette = screenPalette(variant);
  const fieldClass = variant === "wireframe"
    ? "border-slate-300 bg-white text-slate-600"
    : "border-slate-200 bg-white text-[#0F172A] placeholder:text-slate-600 focus:border-[#0F766E] focus:ring-2 focus:ring-teal-100";
  const sharedProps = {
    "aria-label": label,
    className: `min-h-11 w-full rounded-xl border px-3 py-2.5 text-xs outline-none ${fieldClass}`,
    placeholder,
  };

  return (
    <label className="block">
      <span className={`mb-1.5 block text-[11px] font-semibold ${palette.text}`}>{label}</span>
      {multiline
        ? <textarea {...sharedProps} rows={3} />
        : <input {...sharedProps} type="text" />}
    </label>
  );
}

function BadgeIcon({ variant, kind = "star", size = "h-10 w-10" }) {
  const colors = {
    star: "#2563EB",
    spark: "#0F766E",
    heart: "#E8796D",
    leaf: "#16A085",
  };
  const color = colors[kind] || colors.star;
  const outline = variant === "wireframe";

  return (
    <svg className={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle
        cx="24"
        cy="24"
        r="21"
        fill={outline ? "#F8FAFC" : color}
        stroke={outline ? "#64748B" : color}
        strokeWidth="2"
      />
      {kind === "heart" ? (
        <path
          d="M24 35s-11-6.7-11-14.2c0-5.8 7.3-8.1 11-2.8 3.7-5.3 11-3 11 2.8C35 28.3 24 35 24 35Z"
          fill={outline ? "none" : "white"}
          stroke={outline ? "#64748B" : "white"}
          strokeLinejoin="round"
          strokeWidth="2"
        />
      ) : kind === "leaf" ? (
        <path
          d="M14 30c2-10 10-16 21-16-1 11-7 19-17 20m1-4 12-11"
          fill="none"
          stroke={outline ? "#64748B" : "white"}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
      ) : kind === "spark" ? (
        <path
          d="m24 12 3.3 8.7L36 24l-8.7 3.3L24 36l-3.3-8.7L12 24l8.7-3.3L24 12Zm10 17 1.3 3.7L39 34l-3.7 1.3L34 39l-1.3-3.7L29 34l3.7-1.3L34 29Z"
          fill={outline ? "none" : "white"}
          stroke={outline ? "#64748B" : "white"}
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      ) : (
        <path
          d="m24 11 3.8 8 8.8 1.2-6.4 6.2 1.5 8.7-7.7-4.1-7.7 4.1 1.5-8.7-6.4-6.2 8.8-1.2L24 11Z"
          fill={outline ? "none" : "white"}
          stroke={outline ? "#64748B" : "white"}
          strokeLinejoin="round"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

function FeatureTabs({ variant, onNavigate }) {
  const tabs = [
    { label: "Check-ins", screen: "home" },
    { label: "Feedback", screen: "give-feedback" },
    { label: "Recognitions", screen: "recognitions" },
  ];

  return (
    <nav className="mb-4 grid grid-cols-3 gap-1" aria-label="App features">
      {tabs.map((tab, index) => (
        <button
          className={`min-h-11 rounded-lg px-1 py-2 text-[9px] font-semibold disabled:cursor-default disabled:opacity-100 ${
            variant === "wireframe"
              ? `border ${index === 0 ? "border-slate-500 bg-slate-200" : "border-slate-300 bg-white"} text-slate-700`
              : `${index === 0 ? "bg-[#0F766E] text-white" : "bg-white text-slate-600"}`
          }`}
          key={tab.label}
          type="button"
          onClick={() => onNavigate?.(tab.screen)}
          disabled={!onNavigate}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

function GoalRating({ variant, title, goalKey, value = 1, onRatingChange }) {
  const inputId = useId();
  const palette = screenPalette(variant);
  const progress = ((Number(value) + 1) / ratingLevels.length) * 100;
  const track = variant === "wireframe" ? "bg-slate-200" : "bg-slate-100";
  const fill = variant === "wireframe" ? "bg-slate-500" : "bg-[#0F766E]";

  return (
    <ScreenCard variant={variant} className="mb-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className={`text-xs font-semibold ${palette.text}`}>{title}</span>
        <span className={`text-[9px] ${palette.muted}`}>Goal</span>
      </div>
      {variant === "hifi" && (
        <label className="sr-only" htmlFor={inputId}>Set rating for {title}</label>
      )}
      {variant === "hifi" ? (
        <input
          id={inputId}
          className="min-h-11 w-full cursor-pointer accent-[#0F766E] disabled:cursor-default disabled:opacity-100"
          type="range"
          min="0"
          max={ratingLevels.length - 1}
          step="1"
          value={value}
          onChange={(event) => onRatingChange?.(goalKey, Number(event.target.value))}
          disabled={!onRatingChange}
        />
      ) : (
        <div className="relative my-2 h-2 rounded-full bg-slate-200">
          <span className="absolute left-0 top-0 h-2 rounded-full bg-slate-500" style={{ width: `${progress}%` }} />
          <span className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-slate-500 bg-white" style={{ left: `calc(${progress}% - 6px)` }} />
        </div>
      )}
      <div
        className={`mt-1 h-1.5 overflow-hidden rounded-full ${track}`}
        role="progressbar"
        aria-label={`${title} rating progress`}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(progress)}
      >
        <span className={`block h-full rounded-full ${fill}`} style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-2 flex justify-between gap-1">
        {ratingLevels.map((level, index) => (
          <span
            className={`text-[8px] leading-tight ${
              variant === "wireframe"
                ? "text-slate-500"
                : index === Number(value) ? "font-bold text-[#0F766E]" : "text-slate-600"
            }`}
            key={level}
          >
            {level}
          </span>
        ))}
      </div>
    </ScreenCard>
  );
}

export function HomeScreen({ variant = "hifi", onNavigate }) {
  const palette = screenPalette(variant);
  return (
    <div className={`min-h-full px-4 pb-5 pt-4 ${variant === "wireframe" ? "bg-slate-50" : "bg-[#F4F8FB]"}`}>
      <ScreenHeader variant={variant} eyebrow="Your workspace" title="Check-ins" description="Keep conversations moving." />
      <FeatureTabs variant={variant} onNavigate={onNavigate} />
      <div className="mb-2 flex items-center justify-between">
        <h3 className={`text-xs font-bold ${palette.text}`}>Recent check-ins</h3>
        <button className="min-h-11 min-w-11 text-[9px] font-semibold text-[#2563EB] disabled:cursor-default disabled:opacity-100" type="button" onClick={() => onNavigate?.("review-check-in")} disabled={!onNavigate}>
          View all
        </button>
      </div>
      <ScreenCard variant={variant} className="mb-3">
        <button className="min-h-11 w-full text-left disabled:cursor-default disabled:opacity-100" type="button" onClick={() => onNavigate?.("review-check-in")} disabled={!onNavigate}>
          <span className={`block text-xs font-semibold ${palette.text}`}>Goal check-in</span>
          <span className={`mt-1 block text-[10px] ${palette.muted}`}>This month · Ready to review</span>
          {variant === "wireframe" ? (
            <span className="mt-3 block h-2 w-3/4 rounded bg-slate-200" />
          ) : (
            <span className="mt-3 block h-1.5 w-full rounded-full bg-[#E4ECEF]">
              <span className="block h-full w-2/3 rounded-full bg-[#2563EB]" />
            </span>
          )}
        </button>
      </ScreenCard>
      <ScreenCard variant={variant} className="mb-3">
        <button className="min-h-11 w-full text-left disabled:cursor-default disabled:opacity-100" type="button" onClick={() => onNavigate?.("add-check-in")} disabled={!onNavigate}>
          <span className={`block text-xs font-semibold ${palette.text}`}>Start a check-in</span>
          <span className={`mt-1 block text-[10px] ${palette.muted}`}>Rate goals and add optional notes.</span>
        </button>
      </ScreenCard>
      <ScreenCard variant={variant}>
        <div className="flex items-center gap-3">
          <BadgeIcon variant={variant} kind="spark" size="h-9 w-9" />
          <div className="min-w-0">
            <span className={`block text-xs font-semibold ${palette.text}`}>Recognition</span>
            <span className={`mt-1 block text-[10px] ${palette.muted}`}>Browse badges received.</span>
          </div>
          <button className="ml-auto min-h-11 min-w-11 text-[9px] font-semibold text-[#2563EB] disabled:cursor-default disabled:opacity-100" type="button" onClick={() => onNavigate?.("recognitions")} disabled={!onNavigate}>
            Open
          </button>
        </div>
      </ScreenCard>
    </div>
  );
}

export function AddCheckInScreen({
  variant = "hifi",
  ratings = {},
  onRatingChange,
  onNavigate,
  onSubmit,
  onSaveDraft,
  submitted = false,
  draftSaved = false,
}) {
  const palette = screenPalette(variant);
  return (
    <div className={`min-h-full px-4 pb-5 pt-4 ${variant === "wireframe" ? "bg-slate-50" : "bg-[#F4F8FB]"}`}>
      <ScreenHeader variant={variant} eyebrow="Check-in · Step 1 of 2" title="Add Check-In" description="Rate progress against each goal." />
      <GoalRating variant={variant} title="Goal 01" goalKey="goal-1" value={ratings["goal-1"] ?? 1} onRatingChange={onRatingChange} />
      <GoalRating variant={variant} title="Goal 02" goalKey="goal-2" value={ratings["goal-2"] ?? 2} onRatingChange={onRatingChange} />
      <div className="mb-3">
        <Field variant={variant} label="Optional notes" placeholder="Add context if you need it…" multiline />
      </div>
      {submitted && (
        <p className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-[10px] font-semibold text-emerald-800" role="status">
          Check-in submitted in this prototype.
        </p>
      )}
      {draftSaved && (
        <p className="mb-3 rounded-xl border border-slate-200 bg-white p-2 text-[10px] font-semibold text-slate-700" role="status">
          Draft saved in this prototype.
        </p>
      )}
      <div className="grid grid-cols-2 gap-2">
        <ActionButton variant={variant} secondary onClick={onSaveDraft}>Save Draft</ActionButton>
        <ActionButton variant={variant} onClick={onSubmit}>Submit</ActionButton>
      </div>
      <button className={`mt-3 min-h-11 w-full py-2 text-[10px] font-semibold ${palette.muted} disabled:cursor-default disabled:opacity-100`} type="button" onClick={() => onNavigate?.("review-check-in")} disabled={!onNavigate}>
        Preview review
      </button>
    </div>
  );
}

export function ReviewCheckInScreen({ variant = "hifi", onNavigate }) {
  const palette = screenPalette(variant);
  const comparisons = [
    { title: "Goal 01", mine: "Highly Effective", supervisor: "Successful", progress: "w-3/4" },
    { title: "Goal 02", mine: "Successful", supervisor: "Highly Effective", progress: "w-2/3" },
  ];
  return (
    <div className={`min-h-full px-4 pb-5 pt-4 ${variant === "wireframe" ? "bg-slate-50" : "bg-[#F4F8FB]"}`}>
      <ScreenHeader variant={variant} eyebrow="Check-in · Review" title="Review Check-In" description="Compare ratings before your conversation." />
      {comparisons.map((goal) => (
        <ScreenCard variant={variant} className="mb-3" key={goal.title}>
          <span className={`text-xs font-bold ${palette.text}`}>{goal.title}</span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className={`rounded-xl p-2 ${variant === "wireframe" ? "bg-slate-100" : "bg-[#E8F3F4]"}`}>
              <span className={`block text-[9px] ${palette.muted}`}>My rating</span>
              <strong className="mt-1 block text-[10px] text-[#0F766E]">{goal.mine}</strong>
            </div>
            <div className={`rounded-xl p-2 ${variant === "wireframe" ? "bg-slate-100" : "bg-blue-50"}`}>
              <span className={`block text-[9px] ${palette.muted}`}>Supervisor's rating</span>
              <strong className="mt-1 block text-[10px] text-[#2563EB]">{goal.supervisor}</strong>
            </div>
          </div>
          <div className={`mt-3 h-1.5 rounded-full ${variant === "wireframe" ? "bg-slate-200" : "bg-slate-100"}`}>
            <span className={`block h-full rounded-full ${variant === "wireframe" ? "bg-slate-500" : "bg-[#0F766E]"} ${goal.progress}`} />
          </div>
        </ScreenCard>
      ))}
      <ScreenCard variant={variant} className="mb-2">
        <span className={`block text-[10px] font-semibold ${palette.text}`}>My notes</span>
        <span className={`mt-2 block h-2 w-full rounded ${variant === "wireframe" ? "bg-slate-200" : "bg-slate-100"}`} />
        <span className={`mt-1.5 block h-2 w-3/4 rounded ${variant === "wireframe" ? "bg-slate-200" : "bg-slate-100"}`} />
      </ScreenCard>
      <ScreenCard variant={variant}>
        <span className={`block text-[10px] font-semibold ${palette.text}`}>Supervisor's notes</span>
        <span className={`mt-2 block h-2 w-full rounded ${variant === "wireframe" ? "bg-slate-200" : "bg-slate-100"}`} />
        <span className={`mt-1.5 block h-2 w-2/3 rounded ${variant === "wireframe" ? "bg-slate-200" : "bg-slate-100"}`} />
      </ScreenCard>
      <ActionButton variant={variant} onClick={() => onNavigate?.("home")} disabled={!onNavigate} className="mt-3 w-full">Done</ActionButton>
    </div>
  );
}

export function AwardRecognitionScreen({
  variant = "hifi",
  selectedBadge = "Teamwork",
  onSelectBadge,
  onNavigate,
  awarded = false,
  onAward,
}) {
  const palette = screenPalette(variant);
  const badges = [
    { label: "Teamwork", kind: "spark" },
    { label: "Great idea", kind: "star" },
    { label: "Supportive", kind: "heart" },
  ];
  return (
    <div className={`min-h-full px-4 pb-5 pt-4 ${variant === "wireframe" ? "bg-slate-50" : "bg-[#F4F8FB]"}`}>
      <ScreenHeader variant={variant} eyebrow="Recognition" title="Award Recognition" description="Celebrate a colleague's contribution." />
      <div className="mb-4"><Field variant={variant} label="Employee name" placeholder="Choose an employee" /></div>
      <div className="mb-2 flex items-center justify-between">
        <span className={`text-xs font-bold ${palette.text}`}>Choose a badge</span>
        <span className={`text-[9px] ${palette.muted}`}>Swipe to browse</span>
      </div>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {badges.map((badge) => (
          <button
            className={`flex min-h-11 min-w-[92px] flex-col items-center gap-1 rounded-xl border p-2 disabled:cursor-default disabled:opacity-100 ${
              selectedBadge === badge.label
                ? variant === "wireframe" ? "border-slate-500 bg-slate-200" : "border-[#0F766E] bg-teal-50"
                : variant === "wireframe" ? "border-slate-300 bg-white" : "border-slate-200 bg-white"
            }`}
            key={badge.label}
            type="button"
            onClick={() => onSelectBadge?.(badge.label)}
            disabled={!onSelectBadge}
          >
            <BadgeIcon variant={variant} kind={badge.kind} size="h-9 w-9" />
            <span className={`text-[9px] font-semibold ${palette.text}`}>{badge.label}</span>
          </button>
        ))}
      </div>
      {awarded && <p className="mb-3 text-[10px] font-semibold text-emerald-700" role="status">Recognition added in this prototype.</p>}
      <ActionButton variant={variant} onClick={onAward} className="w-full">Award</ActionButton>
      <button className="mt-3 min-h-11 w-full py-2 text-[10px] font-semibold text-[#2563EB] disabled:cursor-default disabled:opacity-100" type="button" onClick={() => onNavigate?.("recognitions")} disabled={!onNavigate}>
        Browse recognitions
      </button>
    </div>
  );
}

export function RecognitionsScreen({ variant = "hifi", onNavigate }) {
  const palette = screenPalette(variant);
  const badges = ["spark", "star", "heart", "leaf"];
  return (
    <div className={`min-h-full px-4 pb-5 pt-4 ${variant === "wireframe" ? "bg-slate-50" : "bg-[#F4F8FB]"}`}>
      <ScreenHeader variant={variant} eyebrow="Recognition" title="Recognitions" description="A place to revisit the good work." />
      <div className="mb-3 flex items-center justify-between">
        <span className={`text-xs font-bold ${palette.text}`}>Badges received</span>
        <span className={`text-[9px] ${palette.muted}`}>All time</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {badges.map((kind, index) => (
          <ScreenCard variant={variant} className="flex min-h-[112px] flex-col items-center justify-center text-center" key={`${kind}-${index}`}>
            <BadgeIcon variant={variant} kind={kind} size="h-10 w-10" />
            {variant === "wireframe" && (
              <div className="mt-2 space-y-1.5" aria-hidden="true">
                <span className="mx-auto block h-2 w-14 rounded bg-slate-200" />
                <span className="mx-auto block h-1.5 w-10 rounded bg-slate-200" />
              </div>
            )}
          </ScreenCard>
        ))}
      </div>
      <ActionButton variant={variant} secondary onClick={() => onNavigate?.("award-recognition")} disabled={!onNavigate} className="mt-4 w-full">
        Award a badge
      </ActionButton>
    </div>
  );
}

export function GiveFeedbackScreen({
  variant = "hifi",
  onSubmit,
  submitted = false,
  onNavigate,
}) {
  const palette = screenPalette(variant);
  const options = ["Include an example", "Suggest a next step", "Request a conversation"];
  return (
    <div className={`min-h-full px-4 pb-5 pt-4 ${variant === "wireframe" ? "bg-slate-50" : "bg-[#F4F8FB]"}`}>
      <ScreenHeader variant={variant} eyebrow="Peer feedback" title="Give Feedback" description="Share a helpful, specific note." />
      <div className="mb-3"><Field variant={variant} label="Employee name" placeholder="Choose an employee" /></div>
      <div className="mb-3"><Field variant={variant} label="Your feedback" placeholder="Write feedback…" multiline /></div>
      <fieldset className="mb-3">
        <legend className={`mb-2 text-[11px] font-semibold ${palette.text}`}>Add detail</legend>
        <div className="space-y-2">
          {options.map((option) => (
            <label className={`flex min-h-11 items-center gap-2 text-[10px] ${palette.text}`} key={option}>
              <input
                className={`h-4 w-4 rounded accent-[#0F766E] disabled:opacity-100 ${variant === "wireframe" ? "appearance-none border border-slate-400 bg-white" : ""}`}
                type="checkbox"
                disabled={!onSubmit}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <div className={`mb-3 rounded-xl border p-2.5 text-[10px] leading-relaxed ${
        variant === "wireframe" ? "border-slate-300 bg-slate-100 text-slate-600" : "border-blue-100 bg-blue-50 text-slate-700"
      }`}>
        <strong className="block mb-1">Proposed visibility</strong>
        The recipient and their manager can see this. Your name is shown.
      </div>
      {submitted && <p className="mb-3 text-[10px] font-semibold text-emerald-700" role="status">Feedback saved in this prototype.</p>}
      <ActionButton variant={variant} onClick={onSubmit} className="w-full">Give Feedback</ActionButton>
      <button className="mt-3 min-h-11 w-full py-2 text-[10px] font-semibold text-[#2563EB] disabled:cursor-default disabled:opacity-100" type="button" onClick={() => onNavigate?.("home")} disabled={!onNavigate}>
        Back to check-ins
      </button>
    </div>
  );
}

export const employeeCheckInScreenComponents = {
  home: HomeScreen,
  "add-check-in": AddCheckInScreen,
  "review-check-in": ReviewCheckInScreen,
  "award-recognition": AwardRecognitionScreen,
  recognitions: RecognitionsScreen,
  "give-feedback": GiveFeedbackScreen,
};

export function InteractiveEmployeePhone({ screens }) {
  const [activeScreen, setActiveScreen] = useState(screens[0].id);
  const [ratings, setRatings] = useState({ "goal-1": 1, "goal-2": 2 });
  const [submitted, setSubmitted] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [awarded, setAwarded] = useState(false);
  const [selectedBadge, setSelectedBadge] = useState("Teamwork");
  const ActiveScreen = employeeCheckInScreenComponents[activeScreen];

  const navigateTo = (screenId) => {
    setActiveScreen(screenId);
    setSubmitted(false);
    setDraftSaved(false);
    setAwarded(false);
  };
  const updateRating = (goal, value) => {
    setRatings((current) => ({ ...current, [goal]: value }));
    setSubmitted(false);
  };

  return (
    <div className="employee-interactive-prototype">
      <div className="mb-4">
        <p className="mb-2 text-sm font-bold text-slate-900">Interactive prototype</p>
        <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a prototype screen">
          {screens.map((screen) => (
            <button
              aria-pressed={activeScreen === screen.id}
              className={`min-h-11 shrink-0 rounded-full border px-3 py-2 text-[11px] font-semibold transition-colors ${
                activeScreen === screen.id
                  ? "border-[#0F766E] bg-[#0F766E] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#0F766E]"
              }`}
              key={screen.id}
              onClick={() => navigateTo(screen.id)}
              type="button"
            >
              {screen.title}
            </button>
          ))}
        </div>
      </div>
      <PhoneFrame variant="hifi" label={screens.find((screen) => screen.id === activeScreen)?.title}>
        <div
          id={`prototype-screen-${activeScreen}`}
          role="region"
          aria-label={`${screens.find((screen) => screen.id === activeScreen)?.title} interactive screen`}
        >
          <ActiveScreen
            variant="hifi"
            ratings={ratings}
            onRatingChange={updateRating}
            onNavigate={navigateTo}
            onSubmit={() => setSubmitted(true)}
            onSaveDraft={() => setDraftSaved(true)}
            submitted={submitted}
            draftSaved={draftSaved}
            selectedBadge={selectedBadge}
            onSelectBadge={setSelectedBadge}
            onAward={() => setAwarded(true)}
            awarded={awarded}
          />
        </div>
      </PhoneFrame>
      <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        Screen concepts are illustrative. No information is submitted or stored.
      </p>
    </div>
  );
}
