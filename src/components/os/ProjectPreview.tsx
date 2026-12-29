import type { Project } from '../../tools/projects';
import { ProjectTile } from '../../tools/ProjectTile';

interface Props {
  project: Project;
  compact?: boolean;
}

export function ProjectPreview({ project, compact = false }: Props) {
  const frameClass = compact ? 'proj-preview is-compact' : 'proj-preview';

  if (project.previewImage) {
    return (
      <div className={frameClass} data-project={project.id}>
        <div className="proj-preview-chrome" aria-hidden>
          <span className="proj-preview-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="proj-preview-title">{project.name}</span>
          <span className="proj-preview-tag">{project.version}</span>
        </div>
        <div className="proj-preview-media">
          <img src={`${import.meta.env.BASE_URL}${project.previewImage}`} alt={`${project.name} UI preview`} loading="lazy" />
        </div>
      </div>
    );
  }

  return (
    <div className={frameClass} data-project={project.id} aria-hidden>
      <div className="proj-preview-chrome">
        <span className="proj-preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="proj-preview-title">{project.name}</span>
        <span className="proj-preview-tag">
          {project.id === 'localkey' ? 'Worker' : project.id === 'ideavault' ? 'Local' : 'Model'}
        </span>
      </div>

      {project.id === 'localkey' ? (
        <div className="proj-mock proj-mock-lk">
          <div className="mock-lk-out">
            <span className="mock-lk-pass">K9#vQ2!mR8xL4@pZ</span>
            <span className="mock-lk-badge">Strong</span>
          </div>
          <div className="mock-lk-bar">
            <span>Length · 16</span>
            <span className="mock-lk-track">
              <i />
            </span>
          </div>
          <div className="mock-lk-chips">
            <span className="is-on">A-Z</span>
            <span className="is-on">a-z</span>
            <span className="is-on">0-9</span>
            <span className="is-on">#!</span>
          </div>
          {!compact && (
            <div className="mock-lk-foot">
              <ProjectTile id="localkey" size={26} />
              <span>Validated offline · 0 requests</span>
            </div>
          )}
        </div>
      ) : project.id === 'ideavault' ? (
        <div className="proj-mock proj-mock-iv">
          <div className="mock-iv-composer">
            <span>Capture draft #architecture ##worker</span>
            <i />
          </div>
          <div className="mock-iv-grid">
            <div className="mock-iv-card is-note">
              <strong>Offline Tooling</strong>
              <span className="mock-iv-meta">Markdown · 3 branches</span>
            </div>
            <div className="mock-iv-tree">
              <span className="mock-iv-root">IdeaVault</span>
              <span className="mock-iv-branch">Capture → Vault</span>
              <span className="mock-iv-branch">Mind Map View</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="proj-mock proj-mock-vertex">
          <div className="mock-vertex-screen">
            <span className="mock-vertex-expr">Price 107 · Quota 112</span>
            <span className="mock-vertex-res">≤ 5% bump risk</span>
          </div>
          <div className="mock-vertex-keys">
            <span className="is-aux">Base 88%</span>
            <span className="is-op">Binomial</span>
            <span className="is-enter">Optimal</span>
          </div>
        </div>
      )}
    </div>
  );
}
