const hermesAgentSidebarExtras = [
  {
    icon: "fa-solid fa-screwdriver-wrench",
    text: "Tools",
    menu: [
      {
        icon: "fa-solid fa-sliders",
        text: "ENVIRONMENT (Ollama / GPU)",
        href: "open-environment.js"
      },
      {
        icon: "fa-regular fa-folder-open",
        text: "Pasta do launcher",
        href: ".",
        fs: true
      }
    ]
  },
  {
    icon: "fa-solid fa-hat-wizard",
    text: "Habilidades (Skills)",
    menu: [
      {
        icon: "fa-regular fa-folder-open",
        text: "Cursor Skills",
        href: "open-skills-folder.js"
      },
      {
        icon: "fa-regular fa-folder-open",
        text: "Claude Skills",
        href: "open-claude-skills-folder.js"
      }
    ]
  }
]

module.exports = {
  version: "6.0",
  title: "Hermes Mod",
  description: "Server-backed Hermes skin manager with live preview and one-click activation.",
  icon: "nous.jpeg",
  menu: async (kernel, info) => {
    const installed = info.exists("app/node_modules")
    const running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js")
    }

    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js"
      }]
    }

    if (!installed) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js"
      }]
    }

    if (running.start) {
      const local = info.local("start.js")
      if (local && local.url) {
        return [{
          default: true,
          icon: "fa-solid fa-wand-magic-sparkles",
          text: "Open Hermes Mod",
          href: local.url
        }, {
          icon: "fa-solid fa-terminal",
          text: "Server Terminal",
          href: "start.js"
        },
        ...hermesAgentSidebarExtras,
        {
          icon: "fa-solid fa-plug",
          text: "Update",
          href: "update.js"
        }, {
          icon: "fa-regular fa-circle-xmark",
          text: "Reset",
          href: "reset.js"
        }]
      }
      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Server Terminal",
        href: "start.js"
      },
      ...hermesAgentSidebarExtras
      ]
    }

    if (running.update) {
      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Updating",
        href: "update.js"
      },
      ...hermesAgentSidebarExtras
      ]
    }

    if (running.reset) {
      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Resetting",
        href: "reset.js"
      },
      ...hermesAgentSidebarExtras
      ]
    }

    return [{
      default: true,
      icon: "fa-solid fa-power-off",
      text: "Start",
      href: "start.js"
    },
    ...hermesAgentSidebarExtras,
    {
      icon: "fa-solid fa-plug",
      text: "Update",
      href: "update.js"
    }, {
      icon: "fa-solid fa-plug",
      text: "Install",
      href: "install.js"
    }, {
      icon: "fa-regular fa-circle-xmark",
      text: "Reset",
      href: "reset.js"
    }]
  }
}
