import React from 'react';
import { Camera } from 'lucide-react';
import { TEAM_OWNERS, TEAM_STAFF, TeamMember } from '../../data/team';
import { imgSize } from '../../utils/imageSize';
import './Team.css';

const TeamCard: React.FC<{ member: TeamMember }> = ({ member }) => (
  <li className="team-card">
    <div className="team-photo">
      {member.photo ? (
        <img
          src={member.photo}
          {...imgSize(member.photo)}
          alt={member.name ? `${member.name}, ${member.role} de ARTTMANIA` : `${member.role} de ARTTMANIA`}
          loading="lazy"
        />
      ) : (
        <div className="team-photo-placeholder">
          <Camera size={36} strokeWidth={1.5} aria-hidden="true" />
          <span>Foto próximamente</span>
        </div>
      )}
    </div>
    <div className="team-info">
      <h3 className="team-role">{member.name ?? member.role}</h3>
      {member.name && <p className="team-subrole">{member.role}</p>}
      {member.tag && <span className="team-tag">{member.tag}</span>}
      {member.description && <p className="team-desc">{member.description}</p>}
    </div>
    {member.responsibilities && (
      <div className="team-resp">
        <h4>Responsabilidades principales</h4>
        <ul>
          {member.responsibilities.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
    )}
  </li>
);

export const Team: React.FC = () => (
  <section id="trabajadores" className="section-padding team-section">
    <div className="container">
      <h2 className="section-title team-title">Trabajadores</h2>
      <ul className="team-grid team-grid-owners">
        {TEAM_OWNERS.map((m) => <TeamCard key={m.id} member={m} />)}
      </ul>
      <ul className="team-grid team-grid-staff">
        {TEAM_STAFF.map((m) => <TeamCard key={m.id} member={m} />)}
      </ul>
    </div>
  </section>
);
