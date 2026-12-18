
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class RitualCaster {

    static get name() { return "ritual-caster"; }
    static get title() { return "Ritual Caster"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(RitualCaster, RitualCaster.#content); }

    static checkPrerequisites(character, features) {
        const intelligence = Number(character.getAbilityScore("intelligence"));
        const wisdom = Number(character.getAbilityScore("wisdom"));
        if (intelligence >= 13 || wisdom >= 13) {
            return { prerequisitesMet: true, text: null };
        }
        return { prerequisitesMet: false, text: "Intelligence or Wisdom >= 13 required" };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        const selection = character.getSelection(
            character.selections, `${RitualCaster.name}-spellcasting-class`, "Spellcasting class", 1);
        selection.hasDependentSelections = true;
        selections.push(selection);
        const spellCastingClass = RitualCaster.#getSpellCastingClass(character);
        if (spellCastingClass) {
            selections.push(character.getSelection(
                character.selections, `${RitualCaster.name}-rituals`, "Rituals", 2, [{ name: "spells" }]));
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${RitualCaster.name}-spellcasting-class`) {
            const classes = [...RitualCaster.#spellCastingClasses];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(classes, selectedValues, [], "Spellcasting class (choose 1) ...");
        }
        if (selectionName == `${RitualCaster.name}-rituals`) {
            let spells = [...sources.find(s => s.name == "spells").options];
            const spellCastingClass = RitualCaster.#getSpellCastingClass(character);
            spells = spells.filter(s => s.classes.includes(spellCastingClass.name) && Number(s.level) == 1 && s.isRitual);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(spells, selectedValues, [], "Rituals (choose 2) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        const spellCastingClass = RitualCaster.#getSpellCastingClass(character);
        if (spellCastingClass) {
            modifiers.push({
                name: `${RitualCaster.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `${spellCastingClass.name}:${spellCastingClass.ability}`,
                target: "spell-casting-class"
            });
        }
        else {
            character.removeSelection(`${RitualCaster.name}-rituals`);
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = RitualCaster.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(RitualCaster.name, RitualCaster.title, RitualCaster.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = RitualCaster.name;
            feature.cardSource = `${RitualCaster.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {
        const featSpells = character.selections.find(s => s.name == `${RitualCaster.name}-rituals`)?.values ?? [];
        for (const spell of featSpells) {
            if (spell.value) {
                spells.push(spell.value);
            }
        }
    }

    static #content = `
        <p>
            You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.
        </p>
        <p>
            When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. Choose one of the following classes: bard, cleric, druid, sorcerer, warlock, or wizard. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. The class you choose also determines your spellcasting ability for these spells: Charisma for bard, sorcerer, or warlock; Wisdom for cleric or druid; or Intelligence for wizard.
        </p>
        <p>
            If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.
        </p>
    `;

    static #getSpellCastingClass(character) {
        let spellCastingClass = null;
        const values = character.selections.find(s => s.name == `${RitualCaster.name}-spellcasting-class`)?.values ?? [];
        if (values.length > 0 && values[0].value) {
            spellCastingClass = RitualCaster.#spellCastingClasses.find(c => c.name == values[0].value);
        }
        return spellCastingClass;
    }

    static #spellCastingClasses = [
        { name: "bard", title: "Bard", ability: "charisma" },
        { name: "cleric", title: "Cleric", ability: "wisdom" },
        { name: "druid", title: "Druid", ability: "wisdom" },
        { name: "sorcerer", title: "Sorcerer", ability: "charisma" },
        { name: "warlock", title: "Warlock", ability: "charisma" },
        { name: "wizard", title: "Wizard", ability: "intelligence" }
    ];
}
