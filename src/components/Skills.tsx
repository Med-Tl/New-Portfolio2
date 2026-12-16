import {
  Workflow,
  Cloud,
  ShieldCheck,
  Code2,
  Network,
  Container,
  Ship,
  Layers,
  Cog,
  Globe,
  MonitorSmartphone,
  Server,
  TerminalSquare,
  FolderKey,
  Gauge,
  Presentation,
  ScanSearch,
  ShieldAlert,
  Coffee,
  GitBranch,
  Package,
  HardDrive,
  Router,
  Shuffle,
  Waypoints,
  Boxes,
  type LucideIcon,
} from 'lucide-react';
import { skillGroups, skillIconMap, type SkillGroup } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

const GROUP_ICONS: Record<SkillGroup['icon'], LucideIcon> = {
  pipeline: Workflow,
  cloud: Cloud,
  shield: ShieldCheck,
  code: Code2,
  network: Network,
};

const SKILL_ICONS: Record<string, LucideIcon> = {
  jenkins: Workflow,
  gitlab: GitBranch,
  docker: Container,
  kubernetes: Ship,
  terraform: Layers,
  aws: Cloud,
  linux: TerminalSquare,
  tomcat: Server,
  bash: Cog,
  windows: MonitorSmartphone,
  activedirectory: FolderKey,
  prometheus: Gauge,
  grafana: Presentation,
  sonarqube: ScanSearch,
  owasp: ShieldAlert,
  java: Coffee,
  git: GitBranch,
  maven: Package,
  gns3: Router,
  eveng: HardDrive,
  vpn: Shuffle,
  dhcp: Waypoints,
  network: Network,
  boxes: Boxes,
};

function SkillCard({ group, active, index }: { group: SkillGroup; active: boolean; index: number }) {
  const GroupIcon = GROUP_ICONS[group.icon];
  return (
    <div
      className="glass-card glass-card-hover group p-6"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
          <GroupIcon size={20} />
        </span>
        <h3 className="font-semibold text-white">{group.title}</h3>
      </div>
      <div className="mt-6 space-y-4">
        {group.skills.map((skill) => {
          const Icon = SKILL_ICONS[skillIconMap[skill.name] ?? ''] ?? Boxes;
          return (
            <div key={skill.name} className="group/skill">
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium text-slate-300 transition-colors group-hover/skill:text-white">
                  <Icon
                    size={15}
                    className="shrink-0 text-accent-400 transition-transform duration-200 group-hover/skill:scale-125"
                  />
                  {skill.name}
                </span>
                <span className="font-mono text-xs text-accent-300">{skill.level}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-700/70">
                <div
                  className="skill-bar-fill relative h-full rounded-full bg-gradient-to-r from-accent-600 via-accent-400 to-cyan-300 transition-[width] duration-1000 ease-out"
                  style={{ width: active ? `${skill.level}%` : '0%' }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="skills" className="relative py-24">
      <div className="wash wash-emerald" aria-hidden />
      <div ref={ref} className={`section-shell reveal ${visible ? 'is-visible' : ''}`}>
        <p className="section-label">My Skills</p>
        <h2 className="section-title">Technical Arsenal</h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.title} group={group} active={visible} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
