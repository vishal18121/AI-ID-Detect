type Props = {
  status: string;
  confidence: number;
  reason: string;
};

function ResultCard({ status, confidence, reason }: Props) {
  const isGenuine = status.toLowerCase().includes("genuine");
  const isForged = status.toLowerCase().includes("forged");

  const statusColor = isGenuine
    ? "text-green-400"
    : isForged
    ? "text-red-400"
    : "text-yellow-400";

  const statusBg = isGenuine
    ? "bg-green-500/10 border-green-500/30"
    : isForged
    ? "bg-red-500/10 border-red-500/30"
    : "bg-yellow-500/10 border-yellow-500/30";

  const statusIcon = isGenuine ? "✓" : isForged ? "✕" : "⚠";

  return (
    <div className="mt-8 animate-[fadeIn_0.6s_ease-out]">

      {/* Main Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-7 text-white shadow-2xl">

        {/* Animated glow */}
        <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl animate-pulse" />

        <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl animate-pulse" />

        {/* Header */}
        <div className="relative text-center">

          <div className="flex items-center justify-center gap-2">
            <span className="text-blue-400 text-xl">✦</span>

            <h2 className="text-2xl font-bold tracking-wide">
              AI Analysis Result
            </h2>

            <span className="text-blue-400 text-xl">✦</span>
          </div>

          <p className="text-slate-400 text-sm mt-2">
            Automated document authenticity assessment
          </p>

        </div>

        {/* Status */}
        <div
          className={`relative mt-7 rounded-2xl border p-6 text-center ${statusBg}`}
        >

          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 text-3xl font-bold ${statusColor} ${statusBg} animate-pulse`}
          >
            {statusIcon}
          </div>

          <p className="mt-4 text-sm uppercase tracking-[0.25em] text-slate-400">
            Assessment
          </p>

          <h3 className={`mt-1 text-3xl font-bold ${statusColor}`}>
            {status}
          </h3>

        </div>

        {/* Confidence */}
        <div className="relative mt-7">

          <div className="flex justify-between items-center mb-3">

            <div>
              <p className="text-slate-400 text-sm">
                AI Confidence
              </p>

              <p className="text-3xl font-bold mt-1">
                {confidence.toFixed(2)}%
              </p>
            </div>

            <div className="text-3xl">
              🤖
            </div>

          </div>

          {/* Progress bar */}
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700">

            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 transition-all duration-1000 ease-out"
              style={{
                width: `${Math.min(Math.max(confidence, 0), 100)}%`,
              }}
            />

          </div>

        </div>

        {/* Reason */}
        <div className="relative mt-7">

          <p className="text-sm uppercase tracking-wider text-slate-400 mb-3">
            Forensic Analysis
          </p>

          <div className="rounded-2xl bg-slate-800/70 border border-slate-700 p-5">

            {reason.split("|").map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 py-2 animate-[fadeIn_0.5s_ease-out]"
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
              >

                <span className="mt-0.5 text-blue-400">
                  ◈
                </span>

                <span className="text-slate-300">
                  {item.trim()}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* Disclaimer */}
        <div className="relative mt-6 rounded-xl bg-slate-800/50 p-4">

          <p className="text-xs leading-relaxed text-slate-500">
            AI screening result only. This assessment should not be
            considered definitive proof of document authenticity.
          </p>

        </div>

      </div>

    </div>
  );
}

export default ResultCard;