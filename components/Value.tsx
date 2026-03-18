export default function Value() {
  return (
    <section className="px-6 md:px-20 py-32 relative bg-[var(--card-bg)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* For Fans */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <h3 className="text-3xl font-bold text-[var(--foreground)] mb-6 flex items-center">
                <span className="w-12 h-1 bg-[var(--accent)] mr-4"></span>
                For Fans
              </h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-[var(--card-bg)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors border border-[var(--border)]">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Discover new artists early</h4>
                  <p className="text-[var(--muted)]">Be the first to find tomorrow&apos;s stars today</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-[var(--card-bg)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors border border-[var(--border)]">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Support the ones you believe in</h4>
                  <p className="text-[var(--muted)]">Make a real difference in their journey</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-[var(--card-bg)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors border border-[var(--border)]">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Be part of their journey</h4>
                  <p className="text-[var(--muted)]">Grow together and share in their success</p>
                </div>
              </div>
            </div>
          </div>

          {/* For Artists */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div>
              <h3 className="text-3xl font-bold text-[var(--foreground)] mb-6 flex items-center">
                <span className="w-12 h-1 bg-[var(--accent)] mr-4"></span>
                For Artists
              </h3>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-[var(--card-bg)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors border border-[var(--border)]">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0a3 3 0 01-5.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20l2-2m8 0a3 3 0 01-5.356-1.857M9 16l2-2m4 0a3 3 0 01-5.356-1.857M9 16H7m2 0a3 3 0 01-5.356-1.857m9 1.857a3 3 0 01-5.356-1.857M9 16l2-2m4 0a3 3 0 01-5.356-1.857" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Grow your audience</h4>
                  <p className="text-[var(--muted)]">Connect with fans who truly care about your music</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-[var(--card-bg)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors border border-[var(--border)]">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4v6h-2v-4H9a1.994 1.994 0 01-1.414-.586m0 0l-2-2H5v4h2v-4H5a1.994 1.994 0 01-1.414-.586m0 0L7 14h4V8h-2V4h2v4h2zm0 0V4a2 2 0 012-2h2a2 2 0 012 2v6" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Connect directly with fans</h4>
                  <p className="text-[var(--muted)]">Build authentic relationships, not just follower counts</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="w-12 h-12 bg-[var(--card-bg)] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent)]/10 transition-colors border border-[var(--border)]">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">Turn early supporters into your advantage</h4>
                  <p className="text-[var(--muted)]">Leverage your core fanbase to amplify your reach</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
