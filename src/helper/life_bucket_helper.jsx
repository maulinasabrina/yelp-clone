//buat menyamakan output
import { blog } from "../data/blog_data";
import { project } from "../data/project_data";
import { custom_section } from "../data/custom_data";


function normalize(item) {
  return {
    id: item.id,
    title: item.title,
    content: item.content || item.description,
    created_at: item.created_at
  };
}

//mengambil data berdasarkan kategori
export function getCategoryData(categoryKey) {
  switch (categoryKey) {

    case "learning":
      return blog
        .filter(b => b.category === "learn")
        .map(normalize);

    case "mini":
      return project
        .filter(p => p.category === "mini" && p.show_in_life_bucket)
        .map(normalize);

    case "systems":
      return custom_section
        .filter(c => c.section_type === "systems")
        .map(normalize);

    case "thought":
      return blog
        .filter(b => b.category === "braindump")
        .map(normalize);

    case "music":
      return custom_section
        .filter(c => c.section_type === "music")
        .map(normalize);

    case "comfort":
      return custom_section
        .filter(c => c.section_type === "comfort")
        .map(normalize);

    case "watch":
      return custom_section 
        .filter(c => c.section_type === "watch")
        .map(normalize);

    default:
      return [];
  }
}
