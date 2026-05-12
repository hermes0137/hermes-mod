module.exports = {
  run: [{
    method: "fs.open",
    params: {
      path: "{{path.join(os.homedir(), '.cursor', 'skills-cursor')}}"
    }
  }]
}
