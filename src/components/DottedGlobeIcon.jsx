import React, { useEffect, useRef } from 'react';

// Maquette d'architecture 3D (building wireframe) en rotation · remplace le globe.
export default function DottedGlobeIcon({
  size = 76,
  isAnimating = false,
  isTriggering = false,
  color = '#dc2626',
  secondaryColor = 'rgba(255, 255, 255, 0.25)',
  highlightColor = '#ef4444',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // ---- Géométrie du bâtiment : deux tours + toit + dalle + grille de plancher ----
    // Sommet du toit (pyramidion) pour la tour principale
    const roofTop = { x: 0, y: -1.35, z: 0 };
    const roofCorners = [
      { x: -0.55, y: -1.0, z: -0.55 },
      { x: 0.55, y: -1.0, z: -0.55 },
      { x: 0.55, y: -1.0, z: 0.55 },
      { x: -0.55, y: -1.0, z: 0.55 },
    ];
    // Tour principale
    const towerBase = [
      { x: -0.7, y: 1.0, z: -0.7 },
      { x: 0.7, y: 1.0, z: -0.7 },
      { x: 0.7, y: 1.0, z: 0.7 },
      { x: -0.7, y: 1.0, z: 0.7 },
    ];
    const towerTop = roofCorners;
    // Tour secondaire (décalée)
    const secondBase = [
      { x: 0.75, y: 1.0, z: -0.35 },
      { x: 1.4, y: 1.0, z: -0.35 },
      { x: 1.4, y: 1.0, z: 0.35 },
      { x: 0.75, y: 1.0, z: 0.35 },
    ];
    const secondTop = [
      { x: 0.75, y: 0.15, z: -0.35 },
      { x: 1.4, y: 0.15, z: -0.35 },
      { x: 1.4, y: 0.15, z: 0.35 },
      { x: 0.75, y: 0.15, z: 0.35 },
    ];
    // Dalle / socle
    const slabBase = [
      { x: -1.1, y: 1.0, z: -1.1 },
      { x: 1.55, y: 1.0, z: -1.1 },
      { x: 1.55, y: 1.0, z: 1.1 },
      { x: -1.1, y: 1.0, z: 1.1 },
    ];
    const slabBottom = slabBase.map((p) => ({ ...p, y: 1.28 }));

    // Arêtes (segments) · chaque segment [a, b, importance]
    const edges = [];
    const addQuad = (a, b, imp = 1) => {
      for (let i = 0; i < 4; i++) edges.push([a[i], a[(i + 1) % 4], imp]);
    };
    // Toit pyramidal
    roofCorners.forEach((c) => edges.push([roofTop, c, 1.6]));
    addQuad(roofCorners, roofCorners, 1.2);
    // Tour principale : colonnes verticales
    for (let i = 0; i < 4; i++) edges.push([towerBase[i], towerTop[i], 1.6]);
    addQuad(towerBase, towerBase, 1.3);
    addQuad(towerTop, towerTop, 1.0);
    // Étages (grille de planchers)
    for (let f = 1; f <= 4; f++) {
      const fy = -1.0 + (f / 5) * 2.0; // de -1.0 (top) vers 1.0 (base)
      const floor = towerBase.map((p) => ({ ...p, y: fy }));
      addQuad(floor, floor, 0.45);
      for (let i = 0; i < 4; i++) edges.push([floor[i], floor[(i + 1) % 4], 0.45]);
    }
    // Tour secondaire
    for (let i = 0; i < 4; i++) edges.push([secondBase[i], secondTop[i], 1.1]);
    addQuad(secondBase, secondBase, 0.9);
    addQuad(secondTop, secondTop, 0.7);
    for (let f = 1; f <= 2; f++) {
      const fy = 0.15 + (f / 3) * 0.85;
      const floor = secondBase.map((p) => ({ ...p, y: fy }));
      for (let i = 0; i < 4; i++) edges.push([floor[i], floor[(i + 1) % 4], 0.35]);
    }
    // Dalle
    addQuad(slabBase, slabBase, 1.0);
    addQuad(slabBottom, slabBottom, 0.7);
    for (let i = 0; i < 4; i++) edges.push([slabBase[i], slabBottom[i], 0.7]);

    // Points (sommets + points de détails "noeuds")
    const allVertices = [roofTop, ...roofCorners, ...towerBase, ...towerTop, ...secondBase, ...secondTop, ...slabBase, ...slabBottom];
    // Petits points lumineux "grue / antenne" qui pulsent
    const sparkPoints = [
      { x: 0, y: -1.35, z: 0, spark: true },
      { x: 1.08, y: -0.45, z: 0, spark: true },
      { x: -0.9, y: 0.4, z: 0.9, spark: true },
    ];

    let angleY = 0;
    const angleX = 0.34;
    let pulsePhase = 0;
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      const center = size / 2;
      const baseScale = size * 0.27;

      const speed = isTriggering ? 0.24 : isAnimating ? 0.06 : 0.014;
      angleY += speed;
      pulsePhase += isTriggering ? 0.32 : isAnimating ? 0.1 : 0.03;

      const pulseAmplitude = isTriggering ? 0.1 : isAnimating ? 0.05 : 0.02;
      const scaleBoost = 1 + Math.sin(pulsePhase) * pulseAmplitude;
      const scale = baseScale * scaleBoost;

      // Halo ambiant
      const ambientHalo = ctx.createRadialGradient(center, center, scale * 0.1, center, center, scale * 2.4);
      ambientHalo.addColorStop(0, isTriggering ? 'rgba(220, 38, 38, 0.35)' : isAnimating ? 'rgba(220, 38, 38, 0.2)' : 'rgba(220, 38, 38, 0.1)');
      ambientHalo.addColorStop(0.65, 'rgba(15, 23, 42, 0.05)');
      ambientHalo.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = ambientHalo;
      ctx.beginPath();
      ctx.arc(center, center, scale * 2.4, 0, Math.PI * 2);
      ctx.fill();

      if (isTriggering) {
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        const waveR = scale * (1.7 + ((pulsePhase * 0.5) % 0.5));
        ctx.arc(center, center, waveR, 0, Math.PI * 2);
        ctx.stroke();
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const project = (p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        return { x: center + x1 * scale, y: center + y2 * scale, z: z2 };
      };

      // Ombre au sol (ellipse)
      const groundProj = project({ x: 0, y: 1.34, z: 0 });
      ctx.fillStyle = 'rgba(220, 38, 38, 0.10)';
      ctx.beginPath();
      ctx.ellipse(groundProj.x, groundProj.y, scale * 1.15, scale * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      // Arêtes avec tri en profondeur (les plus lointaines d'abord, plus fades)
      const drawnEdges = edges.map(([a, b, imp]) => {
        const pa = project(a);
        const pb = project(b);
        return { pa, pb, imp, depth: (pa.z + pb.z) / 2 };
      });
      drawnEdges.sort((e1, e2) => e1.depth - e2.depth);

      for (const e of drawnEdges) {
        const depth = (e.depth + 1.6) / 3.2; // ~0 (loin) → 1 (proche)
        const alpha = 0.14 + depth * 0.7;
        const lineWidth = Math.max(0.6, (0.55 + depth * 1.05) * (size / 64)) * (e.imp > 1 ? 1.25 : 1);
        ctx.beginPath();
        ctx.moveTo(e.pa.x, e.pa.y);
        ctx.lineTo(e.pb.x, e.pb.y);
        if (e.imp > 1) {
          ctx.strokeStyle = highlightColor;
          ctx.shadowColor = 'rgba(220, 38, 38, 0.55)';
          ctx.shadowBlur = isTriggering ? 7 : 3;
        } else if (depth > 0.55) {
          ctx.strokeStyle = color;
          ctx.shadowColor = 'rgba(185, 28, 28, 0.3)';
          ctx.shadowBlur = 1.5;
        } else {
          ctx.strokeStyle = secondaryColor;
          ctx.shadowBlur = 0;
        }
        ctx.globalAlpha = alpha;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }

      // Sommets (petits noeuds lumineux)
      const projectedVerts = allVertices.map(project).sort((a, b) => a.z - b.z);
      const dotScale = size / 64;
      for (const pt of projectedVerts) {
        const depth = (pt.z + 1.6) / 3.2;
        const dotRadius = Math.max(0.9, (0.8 + depth * 1.4) * dotScale);
        ctx.globalAlpha = 0.3 + depth * 0.65;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle = depth > 0.65 ? highlightColor : color;
        ctx.shadowColor = 'rgba(220, 38, 38, 0.5)';
        ctx.shadowBlur = depth > 0.65 ? 4 : 2;
        ctx.fill();
      }

      // Points scintillants (antennes/grues)
      const sparkScale = size / 64;
      sparkPoints.forEach((sp, idx) => {
        const pt = project(sp);
        const tw = 0.5 + 0.5 * Math.sin(pulsePhase * 2.2 + idx * 2.1);
        ctx.globalAlpha = 0.45 + tw * 0.55;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (1.2 + tw * 1.6) * sparkScale, 0, Math.PI * 2);
        ctx.fillStyle = '#fecaca';
        ctx.shadowColor = 'rgba(239, 68, 68, 0.9)';
        ctx.shadowBlur = 8;
        ctx.fill();
      });

      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [size, isAnimating, isTriggering, color, secondaryColor, highlightColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`block flex-shrink-0 pointer-events-none select-none ${className}`}
    />
  );
}
