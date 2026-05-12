// vite.config.js
import { defineConfig } from "file:///D:/Kuliah/smt%207/SIG/UAS-SIG/ecomap/node_modules/vite/dist/node/index.js";
import laravel from "file:///D:/Kuliah/smt%207/SIG/UAS-SIG/ecomap/node_modules/laravel-vite-plugin/dist/index.js";
import compress from "file:///D:/Kuliah/smt%207/SIG/UAS-SIG/ecomap/node_modules/vite-plugin-compression/dist/index.mjs";
var vite_config_default = defineConfig({
  plugins: [
    laravel({
      input: ["resources/css/app.css", "resources/js/app.js"],
      refresh: true
    }),
    compress({
      algorithm: "gzip",
      ext: ".gz",
      threshold: 10240,
      // Hanya kompres file > 10KB
      deleteOriginFile: false
    })
  ],
  build: {
    minify: "esbuild",
    // Minifikasi standar yang cepat
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          // Code splitting: pisahkan vendor besar
          vendor: ["axios"]
        }
      }
    }
  },
  server: {
    watch: {
      ignored: ["**/storage/framework/views/**"]
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxLdWxpYWhcXFxcc210IDdcXFxcU0lHXFxcXFVBUy1TSUdcXFxcZWNvbWFwXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxLdWxpYWhcXFxcc210IDdcXFxcU0lHXFxcXFVBUy1TSUdcXFxcZWNvbWFwXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9LdWxpYWgvc210JTIwNy9TSUcvVUFTLVNJRy9lY29tYXAvdml0ZS5jb25maWcuanNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCBsYXJhdmVsIGZyb20gJ2xhcmF2ZWwtdml0ZS1wbHVnaW4nO1xuaW1wb3J0IGNvbXByZXNzIGZyb20gJ3ZpdGUtcGx1Z2luLWNvbXByZXNzaW9uJztcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgICBwbHVnaW5zOiBbXG4gICAgICAgIGxhcmF2ZWwoe1xuICAgICAgICAgICAgaW5wdXQ6IFsncmVzb3VyY2VzL2Nzcy9hcHAuY3NzJywgJ3Jlc291cmNlcy9qcy9hcHAuanMnXSxcbiAgICAgICAgICAgIHJlZnJlc2g6IHRydWUsXG4gICAgICAgIH0pLFxuICAgICAgICBjb21wcmVzcyh7XG4gICAgICAgICAgICBhbGdvcml0aG06ICdnemlwJyxcbiAgICAgICAgICAgIGV4dDogJy5neicsXG4gICAgICAgICAgICB0aHJlc2hvbGQ6IDEwMjQwLCAvLyBIYW55YSBrb21wcmVzIGZpbGUgPiAxMEtCXG4gICAgICAgICAgICBkZWxldGVPcmlnaW5GaWxlOiBmYWxzZSxcbiAgICAgICAgfSksXG4gICAgXSxcbiAgICBidWlsZDoge1xuICAgICAgICBtaW5pZnk6ICdlc2J1aWxkJywgLy8gTWluaWZpa2FzaSBzdGFuZGFyIHlhbmcgY2VwYXRcbiAgICAgICAgY3NzTWluaWZ5OiB0cnVlLFxuICAgICAgICByb2xsdXBPcHRpb25zOiB7XG4gICAgICAgICAgICBvdXRwdXQ6IHtcbiAgICAgICAgICAgICAgICBtYW51YWxDaHVua3M6IHtcbiAgICAgICAgICAgICAgICAgICAgLy8gQ29kZSBzcGxpdHRpbmc6IHBpc2Foa2FuIHZlbmRvciBiZXNhclxuICAgICAgICAgICAgICAgICAgICB2ZW5kb3I6IFsnYXhpb3MnXSxcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9LFxuICAgIHNlcnZlcjoge1xuICAgICAgICB3YXRjaDoge1xuICAgICAgICAgICAgaWdub3JlZDogWycqKi9zdG9yYWdlL2ZyYW1ld29yay92aWV3cy8qKiddLFxuICAgICAgICB9LFxuICAgIH0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBc1MsU0FBUyxvQkFBb0I7QUFDblUsT0FBTyxhQUFhO0FBQ3BCLE9BQU8sY0FBYztBQUVyQixJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUN4QixTQUFTO0FBQUEsSUFDTCxRQUFRO0FBQUEsTUFDSixPQUFPLENBQUMseUJBQXlCLHFCQUFxQjtBQUFBLE1BQ3RELFNBQVM7QUFBQSxJQUNiLENBQUM7QUFBQSxJQUNELFNBQVM7QUFBQSxNQUNMLFdBQVc7QUFBQSxNQUNYLEtBQUs7QUFBQSxNQUNMLFdBQVc7QUFBQTtBQUFBLE1BQ1gsa0JBQWtCO0FBQUEsSUFDdEIsQ0FBQztBQUFBLEVBQ0w7QUFBQSxFQUNBLE9BQU87QUFBQSxJQUNILFFBQVE7QUFBQTtBQUFBLElBQ1IsV0FBVztBQUFBLElBQ1gsZUFBZTtBQUFBLE1BQ1gsUUFBUTtBQUFBLFFBQ0osY0FBYztBQUFBO0FBQUEsVUFFVixRQUFRLENBQUMsT0FBTztBQUFBLFFBQ3BCO0FBQUEsTUFDSjtBQUFBLElBQ0o7QUFBQSxFQUNKO0FBQUEsRUFDQSxRQUFRO0FBQUEsSUFDSixPQUFPO0FBQUEsTUFDSCxTQUFTLENBQUMsK0JBQStCO0FBQUEsSUFDN0M7QUFBQSxFQUNKO0FBQ0osQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
