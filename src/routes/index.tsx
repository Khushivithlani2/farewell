import { createFileRoute } from "@tanstack/react-router";
import { BotanicalBg } from "@/components/BotanicalBg";
import { LetterWall, type Letter } from "@/components/LetterWall";

export const Route = createFileRoute("/")({
  component: Farewell,
});

// EDIT ME — placeholder content
const NAME = "Dev";

// 12 letters — one from each teammate. Swap in real names, roles & messages.
const LETTERS: Letter[] = [
  {
    from: "Trusha",
    tone: "sage",
    message: `Hey Habibi,

I wasn't thinking I'll get emotional writing this but I did.🥹

You were just the "HR" of my friend's friend group and somewhere in these past 2 years you became one of my closest friend, a brother to me. I know how driven, curious and hardworking you are, and even though I am still mad at you for not telling me this sooner 🙄 but I still wish and pray you enjoy this new chapter of your life. Please , atleast have tya jai ne to koi chhokri pasand karje (If koi chhokri tane pasand kare to 🤭), khali Nehal jode nai farto. Will miss your premium-quality English - hope Ireland is ready for it 🙃

Be your-amazing-self and have faith in God that he'll send some angels disguised as friends who will tolerate you and your English just like we do. 😉

Don't forget you still have to teach me how to drive 🚗`,
  },
  {
    from: "Khushi",
    tone: "cream",
    message: `
Hey Dev,

It's really hard to say goodbye to someone we've spent so much time with. 🥹 But you're leaving for something amazing, so all we can do is be happy for you... even though a part of us wishes we could stop you.

The day i showed  your resignation and you told me you were going to Ireland, it genuinely felt like the end of an era. One of my closest office friends and honestly, one of the reasons I actually like coming to the office is now leaving. that random hangout, that random car rides, lunch break (your slow eating habit), tea break i am really gonna miss all that. 🥲

Mane to seriously man thayu hatu ke tari resignation reject kari dau... (and you know I actually could 😉). But sometimes we have to choose what's right over what we feel.... and I seriously hate that. 🥹

Tari vagar cheese paneer samosa khavani pan maja nai aavse bro. 😭 Office ni masti, random conversations, and all the bakchodi just won't be the same.

I truly wish you all the success and happiness in this new chapter. Enjoy every moment, make unforgettable memories, meet amazing people, and have the best time in Ireland.

Bas ek j vaat --  don't forget us... baki maru gi! 😂

Take care, Go make us proud, bro. We'll be cheering for you from here. ❤️


`,
  },
  {
    from: "Shruti",
    tone: "kraft",
    message: `Started from "Tumhara name kya hai", thinking "kaisa hoga ye banda, sakal se to gentle lag raha hai"😂,

To proudly saying today, "Ye to mera jigri dost hai!"🫶

We lived unlimited madness—from Matheran to Alibag trips, Navratri nights, and legendary office gossip!

We’ll miss the early morning dumas sunrises, random garden cake parties, and squad drives in your car.

Watching you chase your dreams in Ireland makes us so proud! Wishing you the absolute best for your higher studies, Dev!🌟

(We’ll miss you like crazy—par tere birthday ki party abhi bhi baki hai, so you can't get rid of us that easily!)
 `,
  },
  {
    from: "Pratham",
    tone: "sage",
    message: `Jaato hoi to ja ne`,
  },
  {
    from: "Jinay",
    tone: "cream",
    message: `It's hard to believe this day has finally come. Office won't feel the same without you.
From our internship days, one memory I'll never forget is every single time you planned to go out after office. I'd always say, "Na bhai, mare ghar javu che," and without missing a beat, you'd reply with your legendary line:
"Bas javu j che ne!" 😂
That one sentence became your signature. Every time I hear it, it'll remind me of you.
And then there's your unforgettable journey of bringing dahi from Kaushik Bhai's shop. I'm still convinced you were the official Brand Ambassador of Kaushik Bhai Shop. If they ever start a marketing campaign, they owe you royalties. 😄
Jokes apart, thank you for being such an amazing colleague and an even better friend. You brought laughter to ordinary days and made the workplace feel lighter just by being around.
As you begin this new chapter, I hope you achieve everything you've dreamed of. Keep the same positive energy, keep making people laugh, and never lose the person you are.
Just promise me one thing—wherever life takes you, don't forget us. And whenever someone says, "Bas javu j che ne!", make sure they know where it came from.
All the very best for your future, brother. This isn't a goodbye—it's just the start of another story.
We'll miss you. ❤️`,
  },
  {
    from: "Rajan",
    tone: "kraft",
    message: `Hey Dev,
You were the first person to greet me in this company on my first day at wood square, and the friendship went upwards from there onwards, Our friendship is the proof that a bond can be great even if there is no regular communication. Wish you all the very best for your future endeavors and whole new life ahead! Cheers, meet you at Ireland, sometime down the future!!!!`,
  },
  {
    from: "Meet Kothari",
    tone: "sage",
    message: `Aaje Char Savari Food Express mathi gaadi no main component enu engine j viday le chhe, 
je darroj nasta ma je taste/chatako aavto to ee swad have kal thi fiko padi jase, 
wafer chutni mathi wafer and chutni chhuti padi gai,
kale thi savari ane food express ni kami mehsoos thase.`,
  },
  {
    from: "Meet Mavani",
    tone: "cream",
    message: `ભાઈ, સૌથી પહેલા તો આયર્લેન્ડ જવા બદલ ખૂબ ખૂબ અભિનંદન! 🎉
    પણ એક વાત તો કહેવી જ પડશે...
    મારા જીવનની સૌથી મોટી ભૂલ જો કોઈ હોય તો એ તારી વાતોમાં આવીને આ કંપનીમાં જોડાવાની હતી. 🤡
    જ્યારે રેફર કર્યો ત્યારે કંપની વિશે એટલું બધું સારું સારું કહ્યું કે મને લાગ્યું હતું કે સ્વર્ગમાં જવાની ઓફર મળી ગઈ છે. 😌
    પણ ભાઈ... કંપનીનો જે ડાર્ક મોડ હતો એ તો તું બહુ જ સરસ રીતે હાઇડ કરી ગયો. 😂
    હવે હું અહીં રોજ નવા નવા સરપ્રાઇઝનો આનંદ માણી રહ્યો છું... અને તું આરામથી આયર્લેન્ડ ભાગી રહ્યો છે. વાહ મિત્ર... વાહ! 👏😂
    આખરે મુશ્કેલીમાં નાખીને પોતે વિદેશ ભાગી જવાનું પ્લાન તો બહુ પહેલેથી તૈયાર હશે લાગે છે. 😭🤣
    પણ જોક્સ અપાર્ટ...
    સાચે જ, ઓફિસ પછી આપેલી લિફ્ટ,  ચા-નાસ્તાના પ્લાન, અને કામના ટેન્શન વચ્ચે અમને હસાવવાના જે પળો હતા એ ખરેખર યાદ આવશે.
    તારા નવા જીવન માટે દિલથી શુભેચ્છાઓ. આશા છે કે આયર્લેન્ડમાં તને ઘણી સફળતા, ખુશીઓ અને સારી તકો મળે.
    પણ એક વાત યાદ રાખજે...
    આયર્લેન્ડ જઈને ફાસ્ટ નઈ થઈ જવાનુ... 😜
    માપ મા હો... માપ માં!! 🤣❤️
    અને હા... ક્યારેક અમને પણ યાદ કરી લેજે, કારણ કે તારી "માર્કેટિંગ સ્કિલ્સ"નું પરિણામ અમે હજુ પણ ભોગવી રહ્યા છીએ.`,
  },
  {
    from: "Pratik Talaviya",
    tone: "kraft",
    message: `Dev bhai, Ireland javanu fix thai gayu etle have wafer chutney, pani puri, dosa, sandwich ane burgers na countdown pan start thai gaya! 😂🌯🍔
 
Bas have aa baki na 2 months ma jetlu junk food khai shakay etlu khai laiye... pachi to Irish food sathe adjust karvanu! 😜
 
Bro, can't believe aaje tmro last day che. Really happy for you and wishing you nothing but success and happiness in Ireland. Thanks for all the fun, endless conversations, food breaks ane mast memories. Tmne kharekhar miss karishu.
 
Take care, enjoy every moment, stay in touch... ane pachha aavo tyare chocolates, stories ane thodo Irish accent lai ne aavjo! ❤️🇮🇪🍻`,
  },
  {
    from: "Devendra Rami",
    tone: "sage",
    message: `Dev, it was great working with you! 
From all our chess matches, I'm still proudly undefeated , guess you'll have to come back after your studies for a rematch.  
Thanks for all those lifts whenever you spotted me walking to the office, and yes... I still haven't read your India–Pakistan blog, but I promise I will soon! 
Wishing you all the very best for your higher studies and everything that lies ahead. Stay in touch, and good luck with this new journey! `,
  },
  {
    from: "Daksh Jain",
    tone: "cream",
    message: `Hey Dev! 👋Working with you has been a privilege. You always just got  whether we were bouncing ideas around or locking in under a tight deadline to crush that complex SOW and estimation change in record time. 🚀 
I’m definitely going to miss our shared vibes, from blasting Hans Zimmer 🎶 and appreciating Rudy Mancuso, to your legendary habit of adding extra cheese to absolutely everything whether it's Maggi, aloo puri, or paneer cheese samosas! 🧀🍜🍛
As you take this massive leap to Dublin ✈️🇮🇪, remember this quote from The Flash:
"Our fears can play tricks on us, making us afraid to change course, afraid to move on... hidden behind our fears are second chances waiting to be seized." ⚡⚡
Dublin is getting an amazing guy (though they better stock up on cheese! 🧀😂). Go seize every opportunity, keep the epic soundtracks playing, and let's definitely stay in touch!
Wishing you all the best, and remember, if we ever need each other, we are just one call away! 📞👍🌟`,
  },
  {
    from: "Aneri",
    tone: "kraft",
    message: `Heyyy Dev, before you ask… I'm not gonna give an FE PR today. 😂
Ohhh, to finally FE vala AI ma aavi gaya chhe ne! Amari jobs khatra ma muki didhi tame. 🤣
Btw, tya college ma bhanvama dhyan aapje… ane "paneer jevi safed" chhokriyo ne thodi ochhi jojo. 😂
Tu jai pachhi ame tara fav TL nu dhyan rakhasu ke bo rade nai. Ane tane emni updates aapta rehsu… em to updates amari pase thi levani jarur nai pade tane. Tari emni sathe VC par vaat to thati j hase. 😏 I know you'll miss your fav Daal Baati THE MOST! 😂
Chalooo, all the best for your future! ✨
Aavjo… ane startup evu kai karo to yaad rakhjo. 😌 
Bas, have last ma etluj kahish - duao me yaad rakhna. 🫡
("Banno Re Banno" playing in the background)🎶😂`,
  },
  {
    from: "Dhvani Shah",
    tone: "sage",
    message: `I'll miss our random conversations about cars—even though I still think you had way too much love for your Jetta. 😄
I'll miss our chess games during work hours, where you mostly lost... . More often than not, we'd have to stop because the TLs were around!
Glad to have been your "Control Buddy"—and of course, the other way around when you took over my laptop with the Ctrl key.
It's been great seeing the passion you've put into Video Geeks Net alongside work. Keep creating awesome content and growing your channel!
I still can't believe you didn't know about Lord's Cricket Ground when I asked you to visit it. As a sports fan, I'm disappointed... but I'll let it slide this time. 😄
Ireland is getting a great person—just don't spend all your time chasing cars instead of attending lectures.
Wishing you all the success in your studies. Hope you enjoy every moment and come back with an even better car collection!!
And finally, when I come for my Europe tour, the least you can do is remember me and sponsor my stay for a few days 😂`,
  },
  {
    from: "Yom",
    tone: "cream",
    message: `Hey Dev Babu,
    We've been working together on one of the most hectic projects at Crest - AIHouse - for the last 7 months. We were both working on the same tech stack, and honestly, because of your presence, I always had a little less burden on the frontend side. So, thanks for the indirect help. 😉
    Now you've decided to leave us and head to Ireland (the place where India recently lost the T20 series 😄) to pursue your higher studies. It's definitely a huge loss for the AIHouse project and its dedicated developers, but at the same time, I'm genuinely happy for you. You're taking a big step toward a brighter future, even if it means leaving a company that's no less than an MNC. 😉😅
    I wish you nothing but success in this new chapter of your life. May you achieve everything you've been dreaming of and make the most of this amazing opportunity.🍻
    All the best for your future, bro! Have a safe journey, take care of yourself, and keep shining.💫
    And yes... one person is definitely going to miss you a lot. ❤️`,
  },
  {
    from: "Rashesh",
    tone: "kraft",
    message: `Dev, We met first for the Intarp project and from then on I am super grateful for our friendship, I could not be more proud of you and supeerrrr excited for your new journey abroad. I hope you achieve all the success and happiness in the world. Good Luck brother, May Ireland be everything you wish for and more ♥️`,
  },
];

const PHOTOS = [
  { caption: "Dumas ‘26", image: "/Image 1.jpeg" },
  { caption: "Cafe meet", image: "/Image 2.jpeg" },
  { caption: "Navratri special", image: "/Image 3.jpeg" },
  { caption: "Farewell moment", image: "/Image 4.jpeg" },
  { caption: "Foodie gang", image: "/Image 5.jpeg" },
  { caption: "Last standup", image: "/Image 7.jpeg" },
];

function Farewell() {
  return (
    <main className="relative overflow-x-hidden">
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <BotanicalBg className="absolute inset-0 w-full h-full pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-sage-deep mb-6">
            A farewell, with care
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-moss leading-[1.05]">
            Wishing you well,
            <br />
            <span className="italic text-sage-deep">{NAME}</span>
          </h1>
          <p className="mt-8 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            You&rsquo;re off to <span className="text-moss font-medium">Dublin, Ireland</span> to
            study
            <span className="text-moss font-medium"> Artificial Intelligence</span>. Before you go —
            a little something from all of us.
          </p>
        </div>

        {/* scroll indicator — falling leaf */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-sage-deep leaf-fall" fill="currentColor">
            <path
              d="M12 2 C16 6 20 10 18 16 C16 20 12 22 12 22 C12 22 8 20 6 16 C4 10 8 6 12 2 Z"
              opacity="0.85"
            />
            <path d="M12 4 V20" stroke="oklch(0.32 0.05 145)" strokeWidth="0.6" fill="none" />
          </svg>
          <span className="text-[10px] uppercase tracking-[0.3em] text-sage-deep/70">scroll</span>
        </div>
      </section>

      {/* ===== LETTER WALL ===== */}
      <section className="relative py-28 sm:py-36 px-6">
        <div className="absolute inset-0 pointer-events-none opacity-50">
          <BotanicalBg className="absolute inset-0 w-full h-full" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-4">
            <p className="text-xs uppercase tracking-[0.3em] text-sage-deep mb-3">
              Twelve letters, one send-off
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-moss mb-4">
              A bundle left on your desk
            </h2>
            <p className="text-muted-foreground italic max-w-xl mx-auto">
              One envelope from each of us. Pick any to open — or read them all, in any order.
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-sage-deep/60 mt-3 ">
              {LETTERS.length} notes · use ← → to browse
            </p>
          </div>
          <div className="mt-16">
            <LetterWall letters={LETTERS} recipient={NAME} />
          </div>
        </div>
      </section>

      {/* ===== NEXT CHAPTER ===== */}
      <section className="relative py-28 px-6 bg-secondary/40">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sage-deep mb-4">Next chapter</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-moss mb-6">Onward to Dublin</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A new city, an old one, really — the Liffey, the libraries, the low green hills.
              You&rsquo;re trading standups for lecture halls, dashboards for research papers, and
              we couldn&rsquo;t be happier for you.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Go learn the shape of every neural net. Ask the questions no one else will. And when
              the models finally converge, remember the team that&rsquo;s always in your corner.
            </p>
          </div>

          <div className="relative aspect-square">
            <svg viewBox="0 0 300 300" className="w-full h-full" fill="none">
              {/* circuit-vine growing */}
              <g
                className="text-sage-deep"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              >
                <path
                  className="vine-grow"
                  d="M40 260 Q80 200 60 140 Q40 80 120 60 Q200 40 220 120 Q240 200 180 240"
                />
                {[
                  [60, 140],
                  [120, 60],
                  [220, 120],
                  [180, 240],
                  [40, 260],
                ].map(([x, y], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r="4" fill="currentColor" opacity="0.7" />
                    <circle
                      cx={x}
                      cy={y}
                      r="10"
                      stroke="currentColor"
                      strokeWidth="0.4"
                      opacity="0.4"
                    />
                  </g>
                ))}
                {/* neural links */}
                <path
                  d="M60 140 L120 60 M120 60 L220 120 M220 120 L180 240 M180 240 L60 140"
                  strokeWidth="0.5"
                  opacity="0.5"
                  strokeDasharray="2 3"
                />
                {/* leaves along the vine */}
                <path
                  d="M90 100 Q110 95 100 115 Q85 110 90 100 Z"
                  fill="currentColor"
                  opacity="0.5"
                />
                <path
                  d="M200 180 Q220 175 210 195 Q195 190 200 180 Z"
                  fill="currentColor"
                  opacity="0.5"
                />
                <path
                  d="M150 220 Q170 215 160 235 Q145 230 150 220 Z"
                  fill="currentColor"
                  opacity="0.5"
                />
              </g>

              {/* Map pin */}
              <g className="text-brass" transform="translate(140 130)">
                <path
                  d="M15 0 C24 0 30 7 30 15 C30 26 15 44 15 44 C15 44 0 26 0 15 C0 7 6 0 15 0 Z"
                  fill="currentColor"
                  opacity="0.9"
                />
                <circle cx="15" cy="15" r="5" fill="oklch(0.968 0.018 90)" />
              </g>

              {/* Shamrock */}
              <g
                className="text-moss"
                transform="translate(240 40)"
                fill="currentColor"
                opacity="0.7"
              >
                <circle cx="0" cy="6" r="5" />
                <circle cx="6" cy="0" r="5" />
                <circle cx="12" cy="6" r="5" />
                <circle cx="6" cy="12" r="4" />
                <path d="M6 12 L6 22" stroke="currentColor" strokeWidth="1.2" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* ===== MEMORIES GALLERY ===== */}
      <section className="relative py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-sage-deep mb-3">Field notes</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-moss">
              Little moments we&rsquo;ll keep
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
            {PHOTOS.map((p, i) => (
              <div
                key={i}
                className="relative bg-paper p-3 pb-10 shadow-[0_15px_25px_-15px_oklch(0.3_0.04_140_/_0.45)] transition-transform hover:-translate-y-1"
                style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (1.5 + (i % 3))}deg)` }}
              >
                {/* washi tape */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-sage/70 border-x border-dashed border-sage-deep/40"
                  style={{
                    transform: `translateX(-50%) rotate(${i % 2 === 0 ? 4 : -4}deg)`,
                    opacity: 0.85,
                  }}
                />
                <div className="aspect-[4/5] bg-gradient-to-br from-sage/30 via-cream to-kraft/50 flex items-center justify-center overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt={p.caption} className="h-full w-full object-cover" />
                  ) : (
                    <svg
                      viewBox="0 0 40 40"
                      className="w-10 h-10 text-sage-deep/50"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <rect x="6" y="8" width="28" height="22" rx="2" />
                      <circle cx="16" cy="18" r="3" />
                      <path d="M6 26 L14 20 L22 26 L28 22 L34 28" />
                    </svg>
                  )}
                </div>
                <p className="absolute bottom-2 left-0 right-0 text-center font-hand text-lg text-moss">
                  {p.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative py-16 px-6 border-t border-kraft/50 bg-cream">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
          <svg
            viewBox="0 0 60 80"
            className="w-14 h-20 text-sage-deep sway-slow"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <path d="M30 78 V30" />
            <path d="M30 55 Q10 50 6 30 Q26 30 30 55 Z" fill="currentColor" opacity="0.4" />
            <path d="M30 40 Q50 35 54 15 Q34 15 30 40 Z" fill="currentColor" opacity="0.4" />
            <path d="M30 30 Q18 26 16 12 Q28 14 30 30 Z" fill="currentColor" opacity="0.6" />
          </svg>
          <p className="font-serif italic text-2xl text-moss">
            We&rsquo;ll miss you — good luck in Dublin.
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-sage-deep/70">
            Made with care, from the team
          </p>
        </div>
      </footer>
    </main>
  );
}
