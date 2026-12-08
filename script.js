const categoryButtons = [...document.querySelectorAll("[data-category-filter]")];
const skillNodes = [...document.querySelectorAll("[data-skill]")];
const skillDetailTitle = document.querySelector("#skill-detail-title");
const skillDetailCopy = document.querySelector("#skill-detail-copy");
const skillDetailXp = document.querySelector("#skill-detail-xp");

function selectSkill(node) {
  skillNodes.forEach((skill) => {
    const isSelected = skill === node;
    skill.classList.toggle("is-selected", isSelected);
    skill.setAttribute("aria-pressed", String(isSelected));
  });

  skillDetailTitle.textContent = node.dataset.title;
  skillDetailCopy.textContent = node.dataset.detail;

  skillDetailXp.textContent = `+${node.dataset.xp} XP earned`;
}

if (categoryButtons.length && skillNodes.length && skillDetailTitle && skillDetailCopy && skillDetailXp) {
  categoryButtons.forEach((categoryButton) => {
    categoryButton.addEventListener("click", () => {
      const activeCategory = categoryButton.dataset.categoryFilter;
      categoryButtons.forEach((button) => {
        const isActive = button === categoryButton;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      const visibleSkills = skillNodes.filter((node) => node.dataset.category === activeCategory);
      skillNodes.forEach((node) => {
        node.hidden = node.dataset.category !== activeCategory;
      });

      const selectedSkill = visibleSkills.find((node) => node.classList.contains("is-selected")) ?? visibleSkills[0];
      if (selectedSkill) selectSkill(selectedSkill);
    });
  });

  skillNodes.forEach((node) => {
    node.addEventListener("click", () => selectSkill(node));
  });

  selectSkill(skillNodes.find((node) => node.classList.contains("is-selected")) ?? skillNodes[0]);
}
