SELECT 
  n.id,
  n.name,
  n.borough,
  COUNT(DISTINCT p.id) as property_count,
  COUNT(DISTINCT b.id) as building_count,
  GROUP_CONCAT(DISTINCT CASE WHEN p.rented = 1 THEN p.id END) as rented_property_ids
FROM neighborhoods n
LEFT JOIN properties p ON p.neighborhood = n.name
LEFT JOIN buildings b ON b.neighborhood = n.name
GROUP BY n.id, n.name, n.borough
ORDER BY property_count DESC, building_count DESC;
