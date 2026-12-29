
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class PrismaticSpray {

    static get name() { return "prismatic-spray"; }
    static get title() { return "Prismatic Spray"; }
    static get level() { return 7; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "sorcerer", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self (60-foot cone)"; }
    static get components() { return "V, S"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(PrismaticSpray, PrismaticSpray.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const content = `
            <p>
                Eight multicolored rays of light flash from your hand. Each ray is a different color and has a different power and purpose. Each creature in a 60-foot cone must make a Dexterity saving throw. For each target, roll a d8 to determine which color ray affects it.
            </p>
            <p>
                (Additional details under Supplemental Materials.)
            </p>
        `;
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "dexterity" });
        tempFeatures.push(character.getSpellCard(PrismaticSpray, content, characterSpellClasses, attackInfo));

        const supplement = character.getSpellCard(PrismaticSpray.name, PrismaticSpray.#content);
        supplement.name = `spell-supplement-${PrismaticSpray.name}`;
        supplement.title = PrismaticSpray.title;
        supplement.isSupplement = true;
        tempFeatures.push(supplement);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = PrismaticSpray.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            Eight multicolored rays of light flash from your hand. Each ray is a different color and has a different power and purpose. Each creature in a 60-foot cone must make a Dexterity saving throw. For each target, roll a d8 to determine which color ray affects it.
            <table>
                <tr>
                    <th>d8</th>
                    <th>Color</th>
                    <th>Ray Effect</th>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Red</td>
                    <td>The target takes 10d6 fire damage on a failed save, or half as much damage on a successful one.</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>Orange</td>
                    <td>The target takes 10d6 acid damage on a failed save, or half as much damage on a successful one.</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>Yellow</td>
                    <td>The target takes 10d6 lightning damage on a failed save, or half as much damage on a successful one.</td>
                </tr>
                <tr>
                    <td>4</td>
                    <td>Green</td>
                    <td>The target takes 10d6 poison damage on a failed save, or half as much damage on a successful one.</td>
                </tr>
                <tr>
                    <td>5</td>
                    <td>Blue</td>
                    <td>The target takes 10d6 cold damage on a failed save, or half as much damage on a successful one.</td>
                </tr>
                <tr>
                    <td>6</td>
                    <td>Indigo</td>
                    <td>On a failed save, the target is restrained. It must then make a Constitution saving throw at the end of each of its turns. If it successfully saves three times, the spell ends. If it fails its save three times, it permanently turns to stone and is subjected to the petrified condition. The successes and failures don’t need to be consecutive; keep track of both until the target collects three of a kind.</td>
                </tr>
                <tr>
                    <td>7</td>
                    <td>Violet</td>
                    <td>On a failed save, the target is blinded. It must then make a Wisdom saving throw at the start of your next turn. A successful save ends the blindness. If it fails that save, the creature is transported to another plane of existence of the DM’s choosing and is no longer blinded. (Typically, a creature that is on a plane that isn’t its home plane is banished home, while other creatures are usually cast into the Astral or Ethereal planes.)</td>
                </tr>
                <tr>
                    <td>8</td>
                    <td>Special</td>
                    <td>The target is struck by two rays. Roll twice more, rerolling any 8.</td>
                </tr>
            </table>
        </p>
    `;

}
