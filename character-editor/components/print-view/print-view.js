
import { Sources, Utilities } from "../../domain/references.js";
import { EditorViewModel } from "../editor-view/editor-view.js";

export function createModel() {
    return new PrintViewModel();
}

class PrintViewModel {

    #kitElement;

    async init(kitElement) {
        this.#kitElement = kitElement;
        const elementKey = this.#kitElement.getAttribute("kit-element-key");
        const characterUpdateSubscriber = {
            elementKey: elementKey,
            id: `${EditorViewModel.CharacterUpdateTopic}-${elementKey}`,
            object: this,
            callback: this.onCharacterUpdate.name
        };
        UIKit.messenger.subscribe(EditorViewModel.CharacterUpdateTopic, characterUpdateSubscriber);
    }

    async onCharacterUpdate(message) {
        await this.#updateView();
    }

    async onRendered() {
        await this.#updateView();
    }

    getAbilities() {
        const character = EditorViewModel.character;
        const proficiencyBonus = Number(character.getProficiencyBonus());
        const abilities = [];
        for (const ability of Sources.getAbilities()) {
            const value = character.getAbilityScore(ability.name);
            const modifier = character.getAbilityScoreModifier(ability.name);
            const modifierLabel = (modifier >= 0) ? `+ ${modifier}` : `- ${Math.abs(modifier)}`;
            const isProficient = character.modifiers.some(m => m.target == "saving-throw-proficiency" && m.value == ability.name);
            let savingThrow = Number(modifier);
            if (isProficient) {
                savingThrow += proficiencyBonus;
            }
            const savingThrowModifier = this.#getModifiers(character, `saving-throw:${ability.name}`, true);
            savingThrow += savingThrowModifier;
            const savingThrowLabel = (savingThrow >= 0) ? `+ ${savingThrow}` : `- ${Math.abs(savingThrow)}`;
            abilities.push({
                title: ability.title,
                value: value,
                modifier: modifierLabel,
                isProficient: isProficient,
                savingThrow: savingThrowLabel
            })
        }
        return abilities;
    }

    getSkills() {
        const character = EditorViewModel.character;
        const proficiencyBonus = Number(character.getProficiencyBonus());
        const skills = [];
        for (const skill of Sources.getSkills()) {
            let modifier = Number(character.getAbilityScoreModifier(skill.ability));
            const isProficient = character.modifiers.some(m => m.target == "skill-proficiency" && m.value == skill.name);
            if (isProficient) {
                modifier += proficiencyBonus;
            }

            let title = skill.title;
            if (skill.name == "stealth") {
                const hasStealthDisadvantage = this.#hasArmorStealthDisadvantage(character);
                if (hasStealthDisadvantage) {
                    title = `${title} <br/><span style="color:saddlebrown;font-size:small;font-style:italic;padding-right:5px;">(armor disadvantage)</span>`;
                }
            }

            // additional modifiers
            const skillModifiers = this.#getModifiers(character, `skill:${skill.name}`);
            modifier += Number(skillModifiers);
            const modifierLabel = (modifier >= 0) ? `+ ${modifier}` : `- ${Math.abs(modifier)}`;
            skills.push({
                title: title,
                isProficient: isProficient,
                modifier: modifierLabel
            });
        }
        return skills;
    }

    getLanguages() {
        const character = EditorViewModel.character;
        let languages = character.modifiers.filter(m => m.target == "language").map(m => m.value.text);
        languages = Utilities.distinct(languages);
        languages = Utilities.sort(languages);
        return languages;
    }

    async #updateView() {

        const character = EditorViewModel.character;

        // name
        this.#kitElement.querySelector("#name-heading").innerText = character.name ?? "[character name]";

        // portrait
        this.#kitElement.querySelector("#portrait").src = character.portrait ?? "";

        // classes
        this.#updateClasses(character);

        // proficiency bonus
        this.#kitElement.querySelector("#proficiency-bonus").innerText = `+${character.getProficiencyBonus()}`;

        // race
        this.#updateRace(character);

        // size
        const race = this.#getRace(character);
        this.#kitElement.querySelector("#size").innerText = race?.size ?? "";

        // alignment
        this.#kitElement.querySelector("#alignment").innerText = character.alignment?.text ?? "";

        // background
        this.#kitElement.querySelector("#background").innerText = character.background?.text ?? "";

        // description
        this.#kitElement.querySelector("#description").innerHTML = character.description ?? "";

        // initiative
        this.#updateInitiative(character);

        // speed
        this.#updateSpeed(character, race);

        // ac
        this.#updateArmorClass(character);

        // hp
        this.#kitElement.querySelector("#hit-points").innerHTML = character.getHitPoints();

        // hit dice
        this.#updateHitDice(character);

        // abilities
        await UIKit.renderer.renderElement(this.#kitElement.querySelector("#abilities-row"));

        // skills
        await UIKit.renderer.renderElement(this.#kitElement.querySelector("#skills"));

        // armor proficiencies
        this.#updateArmorProficiencies(character);

        // weapon proficiencies
        this.#updateWeaponProficiencies(character);

        // tool proficiencies
        this.#updateToolProficiencies(character);

        // languages
        await UIKit.renderer.renderElement(this.#kitElement.querySelector("#languages"));

        // attack cards
        const features = Sources.getCharacterFeatures(character)
        this.#updateAttackCards(character, features);

        // feature cards
        this.#updateFeatureCards(character, features);

        // spell cards
        this.#updateSpellCards(character, features);

        // supplemental material cards
        this.#updateSupplementalMaterial(character, features);
    }

    #updateClasses(character) {
        let classesHtml = "";
        const characterClasses = character.classes.filter(c => c.value && c.text && c.level);
        for (const characterClass of characterClasses) {
            let className = characterClass.text;
            if (characterClass.subClass?.text) {
                className += ` (${characterClass.subClass.text})`;
            }
            classesHtml += `<div class="row no-wrap">${className}, Level ${characterClass.level}</div>`;
        }
        this.#kitElement.querySelector("#classes").innerHTML = classesHtml;
    }

    #updateRace(character) {
        let race = "";
        if (character.race?.value || character.subRace?.value) {
            race = character.subRace?.text ?? character.race.text ?? "";
        }
        let ethnicity = null;
        const ethnicities = character.selections.find(s => s.name == "human-ethnicity")?.values ?? [];
        for (const selection of ethnicities) {
            if (selection.value) {
                race += ` (${selection.text})`;
                break;
            }
        }
        this.#kitElement.querySelector("#race").innerText = race;
    }

    #getRace(character) {
        if (character.race?.value) {
            return Sources.getRaces(character.sources).find(r => r.name == character.race.value);
        }
        return null;
    }

    #updateInitiative(character) {
        const dexModifier = character.getAbilityScoreModifier("dexterity");
        const initModifiers = this.#getModifiers(character, "initiative", true);
        const initiative = Number(dexModifier) + Number(initModifiers);
        this.#kitElement.querySelector("#initiative").innerHTML = (initiative < 0) ? `${initiative}` : `+${initiative}`;
    }

    #updateSpeed(character, race) {
        const baseSpeed = race?.speed ?? 30;
        const speedModifiers = this.#getModifiers(character, "speed", true);
        this.#kitElement.querySelector("#speed").innerHTML = Number(baseSpeed) + Number(speedModifiers);
    }

    #updateArmorClass(character) {
        let armorClass = 10;
        const dexModifier = this.#getDexterityArmorClassModifier(character).value;
        let acModifiers = character.modifiers.filter(m => m.target == "armor-class").map(m => m.value).reduce((a, b) => Number(a) + Number(b), 0);
        const ac = Number(armorClass) + Number(dexModifier) + Number(acModifiers);
        this.#kitElement.querySelector("#armor-class").innerHTML = ac;
    }

    #getDexterityArmorClassModifier(character) {
        let dexModifier = character.getAbilityScoreModifier("dexterity");
        let label = "Dexterity modifier";
        const hasMediumArmor = character.equipment
            .some(e => e.isEquipped && e.properties && e.properties.some(p => p.name == "armor-type" && p.value == "medium-armor"));
        const hasHeavyArmor = character.equipment
            .some(e => e.isEquipped && e.properties && e.properties.some(p => p.name == "armor-type" && p.value == "heavy-armor"));
        if (hasMediumArmor && dexModifier > 2) {
            dexModifier = 2;
            label += " (medium armor)";
        }
        if (hasHeavyArmor) {
            dexModifier = 0;
            label += " (heavy armor)";
        }
        return { title: label, value: dexModifier };
    }

    #updateHitDice(character) {
        const labels = [];
        const classes = character.classes.filter(c => c.value && c.level);
        for (const characterClass of classes) {
            const hitDieSize = Sources.getClasses(character.sources).find(c => c.name == characterClass.value).hitDieSize
            labels.push(`${characterClass.level}d${hitDieSize}`);
        }
        this.#kitElement.querySelector("#hit-dice").innerHTML = labels.join(", ");
    }

    #updateArmorProficiencies(character) {
        let armorProficiencyLabel = "";
        let armorTypeProficiencies = [
            { name: "light-armor", title: "Light Armor" },
            { name: "medium-armor", title: "Medium Armor" },
            { name: "heavy-armor", title: "Heavy Armor" }
        ];
        armorTypeProficiencies = armorTypeProficiencies
            .filter(p => character.modifiers.some(m => m.target == "armor-proficiency" && m.value == p.name))
            .map(p => p.title);
        armorTypeProficiencies = Utilities.sort(armorTypeProficiencies);
        if (armorTypeProficiencies.length) {
            armorProficiencyLabel += `<div>${armorTypeProficiencies.join("</div><div>")}</div>`
        }
        let armorProficiencies = Sources.getEquipment(character.sources, "armor");
        armorProficiencies = armorProficiencies
            .filter(p => character.modifiers.some(m => m.target == "armor-proficiency" && m.value == p.name))
            .map(p => p.title);
        armorProficiencies = Utilities.sort(armorProficiencies);
        if (armorProficiencies.length) {
            armorProficiencyLabel += `<div>${armorProficiencies.join(", ")}</div>`
        }
        if (!armorProficiencyLabel) {
            armorProficiencyLabel = "[None]";
        }
        this.#kitElement.querySelector("#armor-proficiencies").innerHTML = armorProficiencyLabel;
    }

    #updateWeaponProficiencies(character) {
        let weaponProficiencyLabel = "";
        let weaponTypeProficiencies = [
            { name: "simple-melee", title: "Simple melee weapons" },
            { name: "martial-melee", title: "Martial melee weapons" },
            { name: "simple-ranged", title: "Simple ranged weapons" },
            { name: "martial-ranged", title: "Martial ranged weapons" }
        ];
        weaponTypeProficiencies = weaponTypeProficiencies
            .filter(p => character.modifiers.some(m => m.target == "weapon-proficiency" && m.value == p.name))
            .map(p => p.title);
        weaponTypeProficiencies = Utilities.sort(weaponTypeProficiencies);
        if (weaponTypeProficiencies.length) {
            weaponProficiencyLabel += `<div>${weaponTypeProficiencies.join("</div><div>")}</div>`
        }
        let weaponProficiencies = Sources.getEquipment(character.sources, "weapons");
        weaponProficiencies = weaponProficiencies
            .filter(p => character.modifiers.some(m => m.target == "weapon-proficiency" && m.value == p.name))
            .map(p => p.title);
        weaponProficiencies = Utilities.sort(weaponProficiencies);
        if (weaponProficiencies.length) {
            weaponProficiencyLabel += `<div>${weaponProficiencies.join(", ")}</div>`
        }
        if (!weaponProficiencyLabel) {
            weaponProficiencyLabel = "[None]";
        }
        this.#kitElement.querySelector("#weapon-proficiencies").innerHTML = weaponProficiencyLabel;
    }

    #updateToolProficiencies(character) {
        let toolProficiencyLabel = "";
        let toolProficiencies = Sources.getEquipment(character.sources, "tools");
        toolProficiencies = toolProficiencies
            .filter(p => character.modifiers.some(m => m.target == "tool-proficiency" && m.value == p.name))
            .map(p => p.title);
        toolProficiencies = Utilities.sort(toolProficiencies);
        if (toolProficiencies.length) {
            toolProficiencyLabel += `<div>${toolProficiencies.join("</div><div>")}</div>`
        }
        if (!toolProficiencyLabel) {
            toolProficiencyLabel = "[None]";
        }
        this.#kitElement.querySelector("#tool-proficiencies").innerHTML = toolProficiencyLabel;
    }

    #updateAttackCards(character, features) {
        const attackRows = [...this.#kitElement.querySelectorAll(".attack-row")];
        for (const attackRow of attackRows) {
            attackRow.remove();
        }
        const allAttackCards = features.filter(f => f.cardType == "attack-card" && !f.isSupplement);
        let attackCards = [];
        for (const card of allAttackCards) {
            let attackDescription = "";
            if (card.attacks) {
                attackDescription = card.attacks.map(a => a.description).join("-");
            }
            card.uniqueCheck = `${card.title}+${attackDescription}`;
            if (!attackCards.some(a => a.uniqueCheck == card.uniqueCheck)) {
                card.sortField = `${card.sourcePropertyName ? "" : "zzz"}-${card.title}`;
                attackCards.push(card);
            }
        }
        attackCards = Utilities.sort(attackCards, "sortField");
        let cardsHtml = "";
        for (const card of attackCards) {

            let attacksHtml = "";
            let modifiersHtml = "";
            if (card.attacks) {
                for (const attack of card.attacks) {
                    attacksHtml += `<div>${attack.description}</div>`;
                    if (attack.notes) {
                        for (const note of attack.notes) {
                            attacksHtml += `<div>${note}</div>`;
                        }
                    }
                    if (attack.modifiers) {
                        for (const modifier of attack.modifiers) {
                            modifiersHtml += `<div class="no-wrap" style="font-size:x-small;">${modifier}</div>`;
                        }
                    }
                }
            }
            cardsHtml += `
                 <div class="row attack-row">
                     <div class="card attack-card">
                         <div class="attack-table">
                             <div>
                                 <div class="field-label no-wrap">${card.title}:</div>
                                 <div style="width:100%">
                                     ${attacksHtml}
                                 </div>
                                 <div class="attack-modifier-container">
                                     ${modifiersHtml}
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
             `;
        }
        cardsHtml += `
            <div id="attacks-placeholder"></div>`;
        this.#kitElement.querySelector("#attacks-placeholder").outerHTML = cardsHtml;
    }

    #updateFeatureCards(character, features) {
        this.#kitElement.querySelector("#features-col-1").innerHTML = `<div id="features-col-1-placeholder"></div>`;
        this.#kitElement.querySelector("#features-col-2").innerHTML = `<div id="features-col-2-placeholder"></div>`;
        this.#kitElement.querySelector("#features-col-3").innerHTML = `<div id="features-col-3-placeholder"></div>`;
        this.#kitElement.querySelector("#features-col-3-placeholder").outerHTML = this.#getEquipmentCardHtml(character);
        const allFeatureCards = features.filter(f => f.cardType == "feature-card" && !f.isSupplement);
        let featureCards = [];
        for (const card of allFeatureCards) {
            card.uniqueCheck = `${card.title ?? ""}+${card.cardSource ?? ""}`;
            if (!featureCards.some(fc => fc.uniqueCheck == card.uniqueCheck)) {
                featureCards.push(card);
            }
        }
        featureCards = Utilities.sort(featureCards, "title");
        this.#kitElement.querySelector("#features-col-1-placeholder").outerHTML = this.#getFeaturesUseInfoCardHtml(featureCards);
        const featuresLength = featureCards.length;
        for (let i = 0; i < featuresLength; i++) {
            const displayColumn = this.#getNextColumn("features");
            const index = this.#getNextFeatureCardIndex(featureCards, displayColumn);
            if (index > -1) {
                const featureCard = featureCards[index];
                const featureCardHtml = this.#getFeatureCardHtml(featureCard, displayColumn);
                this.#kitElement.querySelector(`#features-col-${displayColumn}-placeholder`).outerHTML = featureCardHtml;
                featureCards.splice(index, 1);
            }
            else {
                break;
            }
        }
    }

    #updateSpellCards(character, features) {
        let spellCards = features.filter(f => f.cardType == "spell-card" && !f.isSupplement);
        for (const card of spellCards) {
            card.sortField = `${card.level}-${card.title}`;
        }
        spellCards = Utilities.sort(spellCards, ["sortField"]);
        this.#kitElement.querySelector("#spells-col-1").innerHTML = `<div id="spells-col-1-placeholder"></div>`;
        this.#kitElement.querySelector("#spells-col-2").innerHTML = `<div id="spells-col-2-placeholder"></div>`;
        this.#kitElement.querySelector("#spells-col-3").innerHTML = `<div id="spells-col-3-placeholder"></div>`;
        const hasSpellCastingInfo = this.#updateSpellSlotsCards(character);
        const spellTitleRow = this.#kitElement.querySelector("#spells-title-row");
        const spellContainerRow = this.#kitElement.querySelector("#spells-container-row");
        if (spellCards.length > 0 || hasSpellCastingInfo) {
            spellTitleRow.classList.remove("hidden");
            spellContainerRow.classList.remove("hidden");
        }
        else {
            spellTitleRow.classList.add("hidden");
            spellContainerRow.classList.add("hidden");
        }
        const spellsLength = spellCards.length;
        for (let i = 0; i < spellsLength; i++) {
            const displayColumn = this.#getNextColumn("spells");
            const index = (spellCards.length > 0) ? 0 : -1;
            if (index > -1) {
                const spellCard = spellCards[index];
                const spellCardHtml = this.#getFeatureCardHtml(spellCard, displayColumn);
                this.#kitElement.querySelector(`#spells-col-${displayColumn}-placeholder`).outerHTML = spellCardHtml;
                spellCards.splice(index, 1);
            }
            else {
                break;
            }
        }
    }

    #updateSupplementalMaterial(character, features) {
        const allCards = features.filter(f => f.isSupplement);
        let cards = [];
        for (const card of allCards) {
            card.uniqueCheck = `${card.title ?? ""}+${card.cardSource ?? ""}`;
            if (!cards.some(fc => fc.uniqueCheck == card.uniqueCheck)) {
                cards.push(card);
            }
        }
        cards = Utilities.sort(cards, "title");
        let html = "";
        for (const card of cards) {
            let cardSourceClass = "";
            if (["race", "subRace"].includes(card.sourcePropertyName)) {
                cardSourceClass = "race-card";
            }
            if (card.sourcePropertyName.endsWith("-feat")) {
                cardSourceClass = "feat-card";
            }
            if (card.sourcePropertyName == "background") {
                cardSourceClass = "background-card";
            }
            if (card.sourcePropertyName.startsWith("equipment-")) {
                cardSourceClass = "equipment-card";
            }
            if (card.sourcePropertyName == "spell") {
                cardSourceClass = "spell-card"
            }
            let sourceHtml = "";
            if (card.cardSource) {
                sourceHtml = `<div class="feature-card-source">Source: ${card.cardSource}</div>`
            }
            html+= `
            <div class="card feature-card ${cardSourceClass}">
                <div class="corner top-left">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 0,0 l 100,0 a 100 100 0 0 0 -100 100 z"></path>
                    </svg>
                </div>
                <div>
                    <h3>${card.title}</h3>
                    <hr />
                    ${sourceHtml}
                    <div class="content">              
                        ${card.html}
                    </div>
                </div>
                <div class="corner bottom-right">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 100,0 a 100 100 0 0 1 -100 100 l 100,0 z"></path>
                    </svg>
                </div>
            </div>
        `;
        }
        const titleElement = this.#kitElement.querySelector("#supplemental-materials-title-row");
        if (html) {
            titleElement.classList.remove("hidden");
        }
        else {
            titleElement.classList.add("hidden");
        }
        this.#kitElement.querySelector("#supplemental-materials-container-row").innerHTML = html;
    }

    #getModifiers(character, target, numeric) {
        if (numeric) {
            return character.modifiers
                .filter(m => m.target == target)
                .map(m => Number(m.value))
                .reduce((a, b) => a + b, 0);
        }
        return character.modifiers
            .filter(m => m.target == target)
            .map(m => m.value)
            .reduce((a, b) => a + b, 0);
    }

    #getFeaturesUseInfoCardHtml(featureCards) {
        const featuresWithUseInfo = featureCards.filter(fc => fc.useInfo).map(fc => ({
            reset: fc.useInfo.reset,
            uses: fc.useInfo.uses,
            title: fc.title
        }));
        if (featuresWithUseInfo.length == 0) {
            return `<div id="features-col-1-placeholder"></div>`;
        }
        let resetCategories = [
            { name: "short-rest", title: "Per Short rest" },
            { name: "long-rest", title: "Per Long rest" },
            { name: "next-dawn", title: "Uses until next dawn" },
            { name: "encounter", title: "Per encounter" },
            { name: "none", title: "Uses" }
        ];
        const useInfoLabels = [];
        for (const resetCategory of resetCategories) {
            let label = `<div>${resetCategory.title}:</div><ul>`
            const features = featuresWithUseInfo
                .filter(f => f.reset == resetCategory.name)
                .map(f => ({
                    title: f.title,
                    uses: f.uses
                }));
            if (features && features.length > 0) {
                for (const feature of features) {
                    const uses = Number(feature.uses);
                    let useLabel = `${uses} use`;
                    if (uses > 1) {
                        useLabel += "s";
                    }
                    let fillInBoxes = "";
                    for (let i = 0; i < uses; i++) {
                        fillInBoxes += "<div class='fill-in-box-small'></div>";
                    }
                    label += `<li>${feature.title} (${useLabel}): ${fillInBoxes}</li>`;
                }
                label += "</ul>";
                useInfoLabels.push(label);
            }
        }
        const useInfoLabelsHtml = useInfoLabels.join("");
        return `
            <div class="card feature-card">
                <div class="corner top-left">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 0,0 l 100,0 a 100 100 0 0 0 -100 100 z"></path>
                    </svg>
                </div>
                <div class="field-label">Feature uses</div>
                <div>
                    ${useInfoLabelsHtml}
                </div>
                <div class="corner bottom-right">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 100,0 a 100 100 0 0 1 -100 100 l 100,0 z"></path>
                    </svg>
                </div>
            </div>
            <div id="features-col-1-placeholder"></div>
        `;
    }

    #updateSpellSlotsCards(character) {
        const spellCastingInfoList = [];
        const allSpells = Sources.getSpells(character.sources);
        let hasSpellCastingInfo = false;
        for (const characterClass of character.classes) {
            if (characterClass.value) {
                let spellCastingInfo = null;
                const cls = Sources.getClasses(character.sources).find(c => c.name == characterClass.value);
                if (cls?.getSpellCastingInfo) {
                    spellCastingInfo = PrintViewModel.#invokeFunction(cls.getSpellCastingInfo, null, [character, allSpells]);
                }
                if (characterClass.subClass) {
                    const subClass = Sources.getSubClasses(character.sources, characterClass.value)
                        .find(sc => sc.name == characterClass.subClass.value);
                    if (subClass?.getSpellCastingInfo) {
                        spellCastingInfo = PrintViewModel.#invokeFunction(
                            subClass.getSpellCastingInfo, spellCastingInfo, [character, allSpells, spellCastingInfo]);
                    }
                }
                if (spellCastingInfo) {
                    spellCastingInfoList.push(spellCastingInfo);
                    hasSpellCastingInfo = true;
                }
            }
        }
        for (const spellCastingInfo of spellCastingInfoList) {
            const displayColumn = this.#getNextColumn("spells");
            const levelLabels = [];
            for (const level of spellCastingInfo.spellLevels) {
                let fillInBoxes = "";
                for (let i = 0; i < level.slots; i++) {
                    fillInBoxes += "<div class='fill-in-box-small'></div>";
                }
                let levelHtml = `
                    <div class="fill-in-box-small-container">
                        <div class="spell-slots-label">Level ${level.level} spell slots (${level.slots}):</div>
                        ${fillInBoxes}
                    </div>
                `;

                let spellsHtml = "";
                if (spellCastingInfo.prepareSpells) {
                    spellsHtml = "<div>";
                    let spells = level.spells;
                    spells = Utilities.sort(spells, "title");
                    for (const spell of spells) {
                        let spellFillIn = "";
                        if (spell.alwaysPrepared) {
                            spellFillIn = `
                                <div class="spell-preparation-fill-in-box always-prepared">
                                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                                        <text class="icon-text" x="35" y="70" stroke-width="1" style="font: 50px sans-serif;">P</text>
                                    </svg>
                                </div>
                            `;
                        }
                        else {
                            spellFillIn = "<div class='spell-preparation-fill-in-box'></div>";
                        }
                        spellsHtml += `<div style="display:flex;">${spellFillIn}${spell.title}</div>`;
                    }
                    spellsHtml += "</div>"
                }
                else {
                    spellsHtml = "<ul>";
                    let spells = level.spells;
                    spells = Utilities.sort(spells, "title");
                    for (const spell of level.spells) {
                        spellsHtml += `<li>${spell.title}</li>`;
                    }
                    spellsHtml += "</ul>"
                }

                levelHtml += spellsHtml;
                levelLabels.push(levelHtml);
            }

            let prepareSpellsHtml = "";
            let alwaysAvailableNoteHtml = "";
            if (spellCastingInfo.prepareSpells) {
                let prepareSpellsLabel = `Prepare ${spellCastingInfo.numberOfSpellsToPrepare} spell`;
                if (spellCastingInfo.numberOfSpellsToPrepare > 1) {
                    prepareSpellsLabel += "s";
                }
                prepareSpellsHtml = `<div class="spell-preparation-count">${prepareSpellsLabel}</div>`

                alwaysAvailableNoteHtml = `
                    <div class="always-available-note">
                        <div class="spell-preparation-fill-in-box always-prepared">
                            <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                                <text class="icon-text" x="35" y="70" stroke-width="1" style="font: 50px sans-serif;">P</text>
                            </svg>
                        </div>
                        <div style="flex:1;">= always prepared</div>
                    </div>
                `;
            }

            const levelLabelsHtml = "<div>" + levelLabels.join("</div><div>") + "</div>";
            let html = `
                <div class="card feature-card">
                    <div class="corner top-left">
                        <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                            <path d=" M 0,0 l 100,0 a 100 100 0 0 0 -100 100 z"></path>
                        </svg>
                    </div>
                    <div class="field-label">${spellCastingInfo.title}</div>
                    ${prepareSpellsHtml}
                    <div>
                        ${levelLabelsHtml}
                    </div>
                    ${alwaysAvailableNoteHtml}
                    <div class="corner bottom-right">
                        <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                            <path d=" M 100,0 a 100 100 0 0 1 -100 100 l 100,0 z"></path>
                        </svg>
                    </div>
                </div>
                <div id="spells-col-${displayColumn}-placeholder"></div>
            `;
            this.#kitElement.querySelector(`#spells-col-${displayColumn}`).innerHTML = html;       
        }
        return hasSpellCastingInfo;
    }

    #getEquipmentCardHtml(character) {
        const allEquipment = Sources.getEquipment(character.sources);
        const items = character.equipment.map(
            e => (e.properties ?? []).find(p => p.name == "title")?.value ?? allEquipment.find(ae => ae.name == e.name).title);
        let itemsWithCounts = [];
        for (const item of items) {
            const itemWithCount = itemsWithCounts.find(i => i.name == item);
            if (itemWithCount) {
                itemWithCount.count++;
            }
            else {
                itemsWithCounts.push({ name: item, count: 1 });
            }
        }
        for (const item of itemsWithCounts) {
            if (item.count > 1) {
                item.name += ` (x${item.count})`;
            }
        }
        itemsWithCounts = Utilities.sort(itemsWithCounts, "name");
        let equipmentListHtml = "[None]";
        if (itemsWithCounts.length > 0) {
            equipmentListHtml = `<ul><li>${itemsWithCounts.map(i => i.name).join("</li><li>")}</li></ul>`;
        }

        let acModifiers = character.modifiers.filter(m => m.target == "armor-class");
        acModifiers.push(this.#getDexterityArmorClassModifier(character));
        acModifiers = Utilities.sort(acModifiers, "title");
        const acModifierLabels = [];
        for (const modifier of acModifiers) {
            let label = "";
            const value = Number(modifier.value);
            if (value >= 0) {
                label = `<li>${modifier.title}: +${value}</li>`;
            }
            if (value < 0) {
                label = `<li>${modifier.title}: -${Math.abs(value)}</li>`;
            }
            if (label) {
                acModifierLabels.push(label);
            }
        }
        if (acModifierLabels.length == 0) {
            acModifierLabels.push("<li>[None]</li>");
        }
        const acModifierList = acModifierLabels.join("");

        return `
            <div class="card feature-card">
                <div class="corner top-left">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 0,0 l 100,0 a 100 100 0 0 0 -100 100 z"></path>
                    </svg>
                </div>
                <div style="display:flex;justify-content:space-between;">  
                    <div>
                        <div class="field-label">Equipment</div>
                        ${equipmentListHtml}
                    </div>
                    <div style="color:saddlebrown;margin-left:10px;font-size:smaller;">
                        <div class="field-label">Armor class modifiers</div>
                        <ul>
                            ${acModifierList}
                        </ul>
                    </div>
                </div>
                <div class="corner bottom-right">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 100,0 a 100 100 0 0 1 -100 100 l 100,0 z"></path>
                    </svg>
                </div>
            </div>
            <div id="features-col-3-placeholder"></div>
        `;
    }

    #getNextColumn(prefix) {
        const col1Height = Number(this.#getColumnHeight(prefix, 1));
        const col2Height = Number(this.#getColumnHeight(prefix, 2));
        const col3Height = Number(this.#getColumnHeight(prefix, 3));
        let minHeight = col1Height;
        let minColumn = 1;
        if (col2Height < minHeight) {
            minHeight = col2Height;
            minColumn = 2;
        }
        if (col3Height < minHeight) {
            minHeight = col3Height;
            minColumn = 3;
        }
        return minColumn;
    }

    #getColumnHeight(prefix, index) {
        return [...this.#kitElement.querySelector(`#${prefix}-col-${index}`).children]
            .map(c => Number(c.clientHeight))
            .reduce((a, b) => a + b, 0);
    }

    #getNextFeatureCardIndex(cards, columnIndex) {
        let sources = ["race", "sub-race", "background", "class", "sub-class", "feature", "equipment"];[];
        if (columnIndex == 2) {
            sources = ["class", "sub-class", "feature", "race", "sub-race", "background", "equipment"];
        }
        if (columnIndex == 3) {
            sources = ["equipment", "class", "sub-class", "feature", "race", "sub-race", "background"];
        }
        let cardIndex = -1;
        for (const source of sources) {
            cardIndex = cards.findIndex(c => c.sourcePropertyName.startsWith(source));
            if (cardIndex > -1) {
                break;
            }
        }
        if (cardIndex < 0 && cards.length > 0) {
            cardIndex = 0;
        }
        return cardIndex;
    }

    #getFeatureCardHtml(feature, displayColumn) {
        let cardSourceClass = "";
        let hr = "<hr />";
        let spellInfoHtml = "";
        if (["race", "subRace"].includes(feature.sourcePropertyName)) {
            cardSourceClass = "race-card";
        }
        if (feature.sourcePropertyName.endsWith("-feat")) {
            cardSourceClass = "feat-card";
        }
        if (feature.sourcePropertyName == "background") {
            cardSourceClass = "background-card";
        }
        if (feature.sourcePropertyName.startsWith("equipment-")) {
            cardSourceClass = "equipment-card";
            hr = "";
        }
        if (feature.sourcePropertyName == "spell") {
            cardSourceClass = "spell-card"
            hr = "";
            spellInfoHtml = `<div class="spell-info">Level ${feature.level} ${feature.school}</div>`;
            if (feature.level == 0) {
                spellInfoHtml = `<div class="spell-info">${feature.school} cantrip</div>`;
            }
            spellInfoHtml += `<div><b>Casting time:</b> ${feature.castingTime}</div>`;
            spellInfoHtml += `<div><b>Range:</b> ${feature.range}</div>`;
            spellInfoHtml += `<div><b>Components:</b> ${feature.components}</div>`;
            spellInfoHtml += `<div><b>Duration:</b> ${feature.duration}</div>`;
        }
        let sourceHtml = "";
        if (feature.cardSource) {
            sourceHtml = `<div class="feature-card-source">Source: ${feature.cardSource}</div>`
        }

        let attacksHtml = "";
        if (feature.attacks) {
            for (const attack of feature.attacks) {
                attacksHtml += `<div class="attack-description">${attack.description}</div>`;
                if (attack.notes) {
                    for (const note of attack.notes) {
                        attacksHtml += `<div class="attack-description-note">${note}</div>`;
                    }
                }
                if (attack.modifiers) {
                    for (const modifier of attack.modifiers) {
                        attacksHtml += `<div class="attack-description-modifier">${modifier}</div>`;
                    }
                }
            }
        }
        
        let placeholderPrefix = "features";
        if (feature.sourcePropertyName == "spell") {
            placeholderPrefix = "spells";
        }

        return `
            <div class="card feature-card ${cardSourceClass}">
                <div class="corner top-left">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 0,0 l 100,0 a 100 100 0 0 0 -100 100 z"></path>
                    </svg>
                </div>
                <div>
                    <h3>${feature.title}</h3>
                    ${hr}
                    ${spellInfoHtml}
                    ${sourceHtml}
                    ${attacksHtml}
                    <div class="content">              
                        ${feature.html}
                    </div>
                </div>
                <div class="corner bottom-right">
                    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100">
                        <path d=" M 100,0 a 100 100 0 0 1 -100 100 l 100,0 z"></path>
                    </svg>
                </div>
            </div>
            <div id="${placeholderPrefix}-col-${displayColumn}-placeholder"></div>
        `;
    }

    static #invokeFunction(func, errorResponse, args) {
        try {
            return func(...args);
        }
        catch (error) {
            console.error(error);
            return errorResponse;
        }
    }

    #hasArmorStealthDisadvantage(character) {
        let stealthDisadvantage = character.equipment.some(
            e => e.isEquipped && e.properties && e.properties.some(p => p.name == "stealth-disadvantage"));
        if (stealthDisadvantage) {
            const hasMediumArmor = character.equipment.some(
                e => e.isEquipped && e.properties && e.properties.some(p => p.name == "armor-type" && p.value == "medium-armor"));
            const hasMediumArmorStealth = character.modifiers.some(m => m.target == "medium-armor-stealth");
            if (hasMediumArmor && hasMediumArmorStealth) {
                stealthDisadvantage = false;
            }
        }
        return stealthDisadvantage;
    }

}
