
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class MagicInitiate {

    static get name() { return "magic-initiate"; }
    static get title() { return "Magic Initiate"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(MagicInitiate, MagicInitiate.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        const selection = character.getSelection(
            character.selections, `${MagicInitiate.name}-spellcasting-class`, "Spellcasting class", 1);
        selection.hasDependentSelections = true;
        selections.push(selection);
        const spellCastingClass = MagicInitiate.#getSpellCastingClass(character);
        if (spellCastingClass) {
            selections.push(character.getSelection(
                character.selections, `${MagicInitiate.name}-cantrips`, "Cantrips", 2, [{ name: "spells" }]));
            selections.push(character.getSelection(
                character.selections, `${MagicInitiate.name}-spell`, "Spell", 1, [{ name: "spells" }]));
        }

        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${MagicInitiate.name}-spellcasting-class`) {
            const classes = [...MagicInitiate.#spellCastingClasses];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(classes, selectedValues, [], "Spellcasting class (choose 1) ...");
        }
        if (selectionName == `${MagicInitiate.name}-cantrips`) {
            let cantrips = [...sources.find(s => s.name == "spells").options];
            const spellCastingClass = MagicInitiate.#getSpellCastingClass(character);
            cantrips = cantrips.filter(s => s.classes.includes(spellCastingClass.name) && Number(s.level) == 0);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(cantrips, selectedValues, [], "Cantrips (choose 2) ...", true);
        }
        if (selectionName == `${MagicInitiate.name}-spell`) {
            let spells = [...sources.find(s => s.name == "spells").options];
            const spellCastingClass = MagicInitiate.#getSpellCastingClass(character);
            spells = spells.filter(s => s.classes.includes(spellCastingClass.name) && Number(s.level) == 1);
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(spells, selectedValues, [], "Spell (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        const spellCastingClass = MagicInitiate.#getSpellCastingClass(character);
        if (spellCastingClass) {
            modifiers.push({
                name: `${MagicInitiate.name}-spell-casting-class`,
                title: "Spell casting class",
                value: `${spellCastingClass.name}:${spellCastingClass.ability}`,
                target: "spell-casting-class"
            });
        }
        else {
            character.removeSelection(`${MagicInitiate.name}-cantrips`);
            character.removeSelection(`${MagicInitiate.name}-spell`);
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = MagicInitiate.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(MagicInitiate.name, MagicInitiate.title, MagicInitiate.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = MagicInitiate.name;
            feature.cardSource = `${MagicInitiate.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {
        const featCantrips = character.selections.find(s => s.name == `${MagicInitiate.name}-cantrips`)?.values ?? [];
        for (const cantrip of featCantrips) {
            if (cantrip.value) {
                spells.push(cantrip.value);
            }  
        }
        const featSpells = character.selections.find(s => s.name == `${MagicInitiate.name}-spell`)?.values ?? [];
        for (const spell of featSpells) {
            if (spell.value) {
                spells.push(spell.value);
            }
        }
    }

    static #content = `
        <p>
            Choose a class: bard, cleric, druid, sorcerer, warlock, or wizard. You learn two cantrips of your choice from that class's spell list.
        </p>
        <p>
            In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.
        </p>
        <p>
            Your spellcasting ability for these spells depends on the class you chose: Charisma for bard, sorcerer, or warlock; Wisdom for cleric or druid; or Intelligence for wizard.
        </p>
    `;

    static #getSpellCastingClass(character) {
        let spellCastingClass = null;
        const values = character.selections.find(s => s.name == `${MagicInitiate.name}-spellcasting-class`)?.values ?? [];
        if (values.length > 0 && values[0].value) {
            spellCastingClass = MagicInitiate.#spellCastingClasses.find(c => c.name == values[0].value);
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
    ]
}
