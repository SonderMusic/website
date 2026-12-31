export const metadata = {
  title: "AI Notice · sonder",
};

export default function AiNotice() {
  return (
    <>
      <header>
        <h1 className="section__title">AI Notice</h1>
        <p>
          As you've probably guessed, AI was used for both Sonder Desktop and Mobile,
          but not to the same amount, and for those who want to know in more detail,
          this is for you.
        </p>
      </header>
      <section>
        <h2>Sonder Desktop</h2>
        <p>
          At first, Sonder Desktop (formely Sway) was mostly hand-coded, but,
          as the project's scope expanded, AI was used to prototype features, with me
          thoughroughly testing and tweaking them as needed, up until a bit after the
          rebrand and switch to the new layout. After that, I decided to use AI, along
          with rust-everything to port the app to rust and GPUI. Right now, about 90%
          of the app is AI-generated. I hope that soon, I will be able to return to the
          old development model and give even more attention to features and quality.
        </p>
      </section>
      <section>
        <h2>Sonder Mobile</h2>
        <p>
          As for Sonder Mobile, it is and will remain hand-written first, with AI used
          to prototype and test features as needed. I didn't have to rewrite the entire app,
          thus, it remains mostly hand-written.
        </p>
        <p>
          This message was brought to you by me, a human (I think), who still loves making apps.
        </p>
      </section>
    </>
  );
}
