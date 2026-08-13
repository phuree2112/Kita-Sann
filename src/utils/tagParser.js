export function parseFeatureTags(rawText) {
  if (!rawText) return '';
  
  // Replace brackets with badge spans
  // E.g., [+3 ATTACK] -> <span class="badge badge-attack">+3 ATTACK</span>
  return rawText.replace(/\[(.*?)\]/g, (match, p1) => {
    let badgeClass = 'badge-custom';
    const upperText = p1.toUpperCase();
    
    if (upperText.includes('ATTACK') || upperText.includes('โจมตี')) {
      badgeClass = 'badge-attack';
    } else if (upperText.includes('DAMAGE') || upperText.includes('กายภาพ') || upperText.includes('เวทมนตร์')) {
      badgeClass = 'badge-damage';
    } else if (upperText.includes('STRESS') || upperText.includes('ความเครียด')) {
      badgeClass = 'badge-stress';
    }
    
    return `<span class="badge ${badgeClass}">${p1}</span>`;
  });
}
