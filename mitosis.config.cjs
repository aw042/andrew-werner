module.exports = {
  files: "src/components/**",
  targets: ["qwik"],
  dest: "dist",
  options: {
    qwik: {
      typescript: true,
    },
  },
};
