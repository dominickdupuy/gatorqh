import { Reveal } from './Reveal';
import dominickPhoto from '../../assets/team/dominick-dupuy.jpg';
import annaClairePhoto from '../../assets/team/anna-claire-skipper.jpg';
import alicePhoto from '../../assets/team/alice-krupitsky.jpg';
import kenziePhoto from '../../assets/team/kenzie-kemerson.jpg';
import xanderPhoto from '../../assets/team/xander-robbins.jpg';
import jaiPhoto from '../../assets/team/jai-patel.jpg';
import christophePhoto from '../../assets/team/christophe-muracciole.jpg';
import baderPhoto from '../../assets/team/bader-al-saloum.jpg';
import oliverPhoto from '../../assets/team/oliver-deng.jpg';
import cristobalPhoto from '../../assets/team/cristobal-aguilera.jpg';
import sebastianPhoto from '../../assets/team/sebastian-luscher.jpg';
import ericPhoto from '../../assets/team/eric-schwarz.jpg';
import andriaPhoto from '../../assets/team/andria-gonzalez-lopez.jpg';
import saludPhoto from '../../assets/team/salud-avila.jpg';
import alejandroPhoto from '../../assets/team/alejandro-pose-santana.jpg';
import nicolasPhoto from '../../assets/team/nicolas-murguia.jpg';
import loganPhoto from '../../assets/team/logan-dapp.jpg';
import tasminPhoto from '../../assets/team/tasmin-alam.jpg';

type TeamMember = {
  name: string;
  role: string;
  photo: string;
  linkedin?: string;
  objectPosition?: string;
  zoom?: number;
};

const team: TeamMember[] = [
  {
    name: 'Dominick Dupuy',
    role: 'Co-Founder',
    photo: dominickPhoto,
    linkedin: 'https://www.linkedin.com/in/dominick-dupuy/',
  },
  {
    name: 'Anna Claire Skipper',
    role: 'Co-Founder',
    photo: annaClairePhoto,
    linkedin: 'https://www.linkedin.com/in/anna-claire-skipper/',
    objectPosition: '42% 30%',
    zoom: 1.4,
  },
  {
    name: 'Xander Robbins',
    role: 'Vice President',
    photo: xanderPhoto,
    linkedin: 'https://www.linkedin.com/in/xander-robbins/',
    objectPosition: 'center 10%',
  },
  {
    name: 'Alice Krupitsky',
    role: 'Head of Marketing',
    photo: alicePhoto,
    linkedin: 'https://www.linkedin.com/in/alicekrupitsky/',
  },
  {
    name: 'Kenzie Kemerson',
    role: 'Digital Designer & Photographer',
    photo: kenziePhoto,
    linkedin: 'https://www.linkedin.com/in/kenzie-kemerson-b2529731b/',
    objectPosition: 'center 38%',
    zoom: 1.3,
  },
  {
    name: 'Tasmin Alam',
    role: 'Marketing & Design Associate',
    photo: tasminPhoto,
    linkedin: 'https://www.linkedin.com/in/tasmin-alam-0790b1349/',
  },
];

const judges: TeamMember[] = [
  {
    name: 'Eric Schwarz',
    role: 'Judge',
    photo: ericPhoto,
    linkedin: 'https://www.linkedin.com/in/eric-a-schwarz/',
    objectPosition: 'center 20%',
    zoom: 1.6,
  },
  {
    name: 'Andria Gonzalez Lopez',
    role: 'Judge',
    photo: andriaPhoto,
    linkedin: 'https://www.linkedin.com/in/andria-gonzalez-lopez-79713b21b/',
  },
  {
    name: 'Salud Avila',
    role: 'Judge',
    photo: saludPhoto,
    linkedin: 'https://www.linkedin.com/in/saludavila/',
  },
  {
    name: 'Alejandro Pose Santana',
    role: 'Judge',
    photo: alejandroPhoto,
    linkedin: 'https://www.linkedin.com/in/alejandro-pose-santana-019452268/',
  },
  {
    name: 'Nicolas Murguia',
    role: 'Judge',
    photo: nicolasPhoto,
    linkedin: 'https://www.linkedin.com/in/nicolasmurguia/',
  },
  {
    name: 'Logan Dapp',
    role: 'Judge',
    photo: loganPhoto,
    linkedin: 'https://www.linkedin.com/in/logandapp/',
  },
];

const volunteers: TeamMember[] = [
  {
    name: 'Jai Patel',
    role: 'Volunteer',
    photo: jaiPhoto,
    linkedin: 'https://www.linkedin.com/in/jai-patel-jp/',
  },
  {
    name: 'Christophe Muracciole',
    role: 'Volunteer',
    photo: christophePhoto,
    linkedin: 'https://www.linkedin.com/in/christophe-muracciole/',
  },
  {
    name: 'Bader Al-Saloum',
    role: 'Volunteer',
    photo: baderPhoto,
    linkedin: 'https://www.linkedin.com/in/bader-al-saloum/',
  },
  {
    name: 'Oliver Deng',
    role: 'Volunteer',
    photo: oliverPhoto,
    linkedin: 'https://www.linkedin.com/in/oliver-deng/',
  },
  {
    name: 'Cristobal Aguilera',
    role: 'Volunteer',
    photo: cristobalPhoto,
    linkedin: 'https://www.linkedin.com/in/cristobalaguilera14/',
  },
  {
    name: 'Sebastian Luscher',
    role: 'Volunteer',
    photo: sebastianPhoto,
    linkedin: 'https://www.linkedin.com/in/sebastianluscher/',
  },
];

const nameStyle = {
  fontFamily: "'Orbitron', sans-serif",
  fontSize: '14px',
  letterSpacing: '0.5px',
  lineHeight: 1.4,
};

const subheadingStyle = {
  fontFamily: "'Orbitron', sans-serif",
  fontSize: 'clamp(10px, 2vw, 16px)',
  lineHeight: 1.7,
};

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <div
      className="group flex h-full flex-col items-center gap-4 border border-[#1a1a2e] bg-[#0D0D1A] p-6 transition-all duration-200 hover:bg-[#111128] hover:border-[#00FFB3] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,255,179,0.15)]"
    >
      <div className="aspect-square w-full max-w-56 overflow-hidden rounded-full border-2 border-[#2a2a3e] group-hover:border-[#00FFB3] transition-colors duration-200">
        <img
          src={member.photo}
          loading="lazy"
          decoding="async"
          alt={member.name}
          className="h-full w-full object-cover"
          style={{
            imageRendering: 'auto',
            objectPosition: member.objectPosition ?? 'center',
            transform: member.zoom ? `scale(${member.zoom})` : undefined,
            transformOrigin: member.objectPosition ?? 'center',
          }}
        />
      </div>
      {/* Room for a two-line name and two-line role keeps every card the same height. */}
      <div className="flex min-h-[calc(2*1.4*14px+4px+2*18px)] flex-col items-center justify-center text-center">
        {member.linkedin ? (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="text-white mb-1 inline-block hover:text-[#00FFB3] hover:underline transition-colors duration-200"
            style={nameStyle}
          >
            {member.name}
          </a>
        ) : (
          <p className="text-white mb-1" style={nameStyle}>
            {member.name}
          </p>
        )}
        <p
          className="text-[#00FFB3]"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '12px',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          {member.role}
        </p>
      </div>
    </div>
  );
}

// Flex-wrap keeps partial rows centered.
function MemberGrid({ members, desktopWidth }: { members: TeamMember[]; desktopWidth: string }) {
  return (
    <div className="flex w-full flex-wrap justify-center gap-6">
      {members.map((member, index) => (
        <Reveal
          key={member.name}
          delay={index * 110}
          className={`w-full sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-3rem)/3)] ${desktopWidth}`}
        >
          <MemberCard member={member} />
        </Reveal>
      ))}
    </div>
  );
}

export function Team() {
  return (
    <section id="team" className="bg-[#0D0D1A] pb-16 pt-3 md:pb-24 md:pt-5">
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="mb-9 text-center md:mb-12">
          <div className="mb-4">
            <span
              className="pixel-pill"
              style={{
                ['--pill-bg' as string]: '#00FFB3',
                ['--pill-text' as string]: '#003021',
                ['--pill-border' as string]: '#171717',
                ['--pill-shadow' as string]: '#005c3f',
                ['--pill-depth' as string]: 'rgba(0,90,60,0.18)',
                fontFamily: "'Space Mono', monospace",
                fontSize: '12px',
                fontWeight: 600,
              }}
            >
              THE CREW
            </span>
          </div>
          <h2
            className="text-white mb-4 text-center"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 'clamp(10px, 2vw, 16px)',
              lineHeight: 1.7,
            }}
          >
            MEET THE TEAM BEHIND GATOR QUANT HACKS
          </h2>
        </Reveal>

        <div
          className="w-full mb-8"
          style={{
            height: '1px',
            background:
              'linear-gradient(90deg, transparent, #FA4616 20%, #00FFB3 50%, #003087 80%, transparent)',
          }}
        />

        <MemberGrid members={team} desktopWidth="xl:w-[calc((100%-7.5rem)/6)]" />

        <Reveal className="mb-8 mt-16 text-center md:mt-20">
          <h3 className="text-white text-center" style={subheadingStyle}>
            VOLUNTEERS
          </h3>
        </Reveal>

        <MemberGrid members={volunteers} desktopWidth="xl:w-[calc((100%-7.5rem)/6)]" />

        <Reveal className="mb-8 mt-16 text-center md:mt-20">
          <h3 className="text-white text-center" style={subheadingStyle}>
            JUDGES
          </h3>
        </Reveal>

        <MemberGrid members={judges} desktopWidth="lg:w-[calc((100%-6rem)/5)]" />
      </div>
    </section>
  );
}
