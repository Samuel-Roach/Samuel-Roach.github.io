import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import matter from 'gray-matter';

// Compiles /content/**/*.md into plain JS modules at build/dev time, so
// frontmatter parsing (gray-matter) never has to run in the browser bundle.
function markdownContent() {
  return {
    name: 'markdown-content',
    transform(code, id) {
      if (!id.endsWith('.md')) return;
      const { data, content } = matter(code);
      const slug = id.split('/').pop().replace(/\.md$/, '');
      const payload = { slug, ...data, body: content };
      return { code: `export default ${JSON.stringify(payload)};`, map: null };
    },
  };
}

export default defineConfig({
  plugins: [react(), markdownContent()],
});
