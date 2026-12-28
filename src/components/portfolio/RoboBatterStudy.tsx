const evidence = 'https://github.com/srigan-s/baseball-humanoid-29DOF/blob/eb86fb6d67721f8c0e6ae18599ac18b207a7d5d3/docs';
const pitches = 512;
const scores = [
  { label: 'Fixed center', centered: 138, controlled: 500 },
  { label: 'Nearest forecast', centered: 196, controlled: 481 },
  { label: 'PPO · 210', centered: 212, controlled: 483 },
  { label: 'PPO · 211', centered: 206, controlled: 481 },
  { label: 'PPO · 212', centered: 216, controlled: 482 },
];

export function RoboBatterStudy() {
  return (
    <div className="batting-study">
      <section aria-labelledby="batting-swing">
        <div className="project-case-section-heading">
          <p className="eyebrow">01 / Full swing</p>
          <h2 id="batting-swing">What fails at 90.9 mph?</h2>
          <p>
            The ball takes 450 ms to arrive. The G1 starts turning before release, sweeps the bat
            through 190° and sends the practice ball 8.87 m upfield. Model predictive control plans
            the weight shift. Every 10 ms a whole-body solver computes 29 motor torques while
            keeping track of all eight foot contacts.
          </p>
          <p>
            Switching to a 145 g baseball at the same speed delivered 7.25 times the incoming
            momentum. Both pitches met the barrel at the same instant, but the heavier ball
            unloaded the right gripper 80 microseconds later. The simulation stopped there.
          </p>
        </div>
        <div className="project-case-gallery">
          <figure className="project-case-video">
            <video aria-label="Both grippers open and the bat drops in free fall" controls playsInline
              poster="/robobatter/grip-release.jpg" preload="none" src="/robobatter/grip-release.mp4" />
            <figcaption>The bat is held by friction, not welded to the wrists. Open the grippers and it drops 44.3 cm in 300 ms.</figcaption>
          </figure>
          <figure className="project-case-image">
            <a href="/robobatter/impact-loads.png" target="_blank" rel="noopener noreferrer">
              <img width="1906" height="623" loading="lazy" src="/robobatter/impact-loads.png"
                alt="Grip forces at impact. The right hand loses contact with the 145 g ball in play, while both stay loaded with the 20 g ball." />
            </a>
            <figcaption>Grip load sampled every 10 µs around impact. Open the plot for a closer look.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="batting-aim">
        <div className="project-case-section-heading">
          <p className="eyebrow">02 / Learned aim</p>
          <h2 id="batting-aim">Moving the target by 8&nbsp;mm</h2>
          <p>
            For a separate experiment I lobbed 145 g balls from just 1.2 m away. I trained a
            small network with proximal policy optimization (PPO) to aim 8 mm left, straight
            ahead or 8 mm right based on predicted crossing, sideways velocity and uncertainty.
            The controller still handles balance, timing and grip.
          </p>
        </div>
        <figure className="project-case-video">
          <video aria-label="Same slow lob with fixed aim on the left and PPO on the right" controls playsInline
            poster="/robobatter/aim-pair.jpg" preload="none" src="/robobatter/aim-pair.mp4" />
          <figcaption>Pitch 42003 · Both swings hit at 1.029 s. Fixed aim landed 50.7 mm off center. PPO chose −8 mm and landed 1.8 mm off center.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="batting-results">
        <div className="project-case-section-heading">
          <p className="eyebrow">03 / 512 unseen lobs</p>
          <h2 id="batting-results">Better placement, fewer returns</h2>
          <p>
            With the same compact stroke, PPO 210 put <strong>74 more shots within
            5 cm of center</strong> than fixed aim, but completed 17 fewer returns. Against a
            rule that simply picked the target nearest the forecast, it gained 16 centered shots.
            The numbers 210–212 identify three training seeds tested on the same pitches.
          </p>
        </div>
        <table className="batting-scores">
          <caption>Out of 512 pitches per controller. Centered shots are a subset of controlled returns.</caption>
          <thead>
            <tr><th scope="col">Aim</th><th scope="col">Within 5 cm</th><th scope="col">Controlled</th></tr>
          </thead>
          <tbody>
            {scores.map(({ label, centered, controlled }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {[centered, controlled].map((value, i) => (
                  <td key={i}>
                    <div>
                      <span aria-hidden="true"><span style={{ width: `${100 * value / pitches}%` }} /></span>
                      {value}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted-copy text-sm leading-6">
          A controlled return requires a forward hit, a fair landing, both grips, continuous
          support and 100 ms back in the ready pose. PPO 210 lost foot contact
          24 times versus six for fixed aim. Declines and stops count against both scores.
        </p>
        <div className="project-case-links mt-5">
          <a href={`${evidence}/ROBOBATTER_TECHNICAL.md#a-second-ppo-experiment-choose-where-to-aim`}>Methods and uncertainty</a>
          <a href={`${evidence}/experiments/robobatter/aim-512.json`}>All 512 pitches</a>
          <a href={`${evidence}/ROBOBATTER_TECHNICAL.md#reproduce-the-study`}>Reproduce the study</a>
        </div>
      </section>
    </div>
  );
}
