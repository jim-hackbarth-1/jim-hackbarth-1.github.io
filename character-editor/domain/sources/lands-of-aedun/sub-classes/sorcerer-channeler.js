
export class SorcererChanneler {

    static get name() {
        return "sorcerer-channeler";
    }

    static get title() {
        return "Channeler";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-classes/sorcerer-channeler.html";
    }

    static get className() {
        return "sorcerer";
    }

    static getSelections(character, classIndex) {
        const selections = [];
        const characterClass = character.classes.find(c => c.value == "sorcerer");
        const selectionInfo = SorcererChanneler.#getSelectionInfo(character);
        const levels = [1, 6, 14, 18];
        for (const level of levels) {
            if (Number(characterClass.level) >= level) {
                const currentSelections = selectionInfo
                    .filter(i => i.selectedLevel == level && !i.isReplacement)
                    .map(i => ({ value: i.value, text: i.text }));
                if (currentSelections.length == 0) {
                    let selectionText = `Channeling Art - Level ${level} (choose 1) ...`;
                    if (level == 1) {
                        selectionText = `Channeling Art - Level ${level} (choose 2) ...`;
                    }
                    currentSelections.push({ value: null, text: selectionText });
                }
                let lockedByReplacement = false;
                if (level >= 6 && currentSelections.length > 0 && currentSelections[0].value) {
                    const currentSelection = currentSelections[0].value;
                    lockedByReplacement = selectionInfo.some(i => i.value == currentSelection && i.replacedLevel);

                }
                selections.push({
                    name: `${SorcererChanneler.name}-channeling-art-level-${level}`,
                    title: `Channeling Art - Level ${level}`,
                    maxSelections: (level == 1) ? 2 : 1,
                    locked: lockedByReplacement,
                    alertMessage: lockedByReplacement ? "Disabled: Selection has been replaced" : null,
                    sources: [],
                    currentSelections: currentSelections
                });
                if (level >= 6) {
                    const currentReplacedSelections = selectionInfo
                        .filter(i => i.replacedLevel == level)
                        .map(i => ({ value: i.value, text: i.text }));
                    if (currentReplacedSelections.length == 0) {
                        currentReplacedSelections.push(
                            { value: null, text: `Channeling Art Replaced - Level ${level} (optional, choose 1) ...` });
                    }
                    const currentReplacementSelections = selectionInfo
                        .filter(i => i.selectedLevel == level && i.isReplacement)
                        .map(i => ({ value: i.value, text: i.text }));
                    if (currentReplacementSelections.length == 0) {
                        currentReplacementSelections.push(
                            { value: null, text: `Channeling Art Replacement - Level ${level} (optional, choose 1) ...` });
                    }
                    const replacedLocked = currentReplacementSelections.length > 0 && currentReplacementSelections[0].value;
                    const replacementLocked = currentReplacedSelections.length == 0 || !currentReplacedSelections[0].value;
                    selections.push({
                        name: `${SorcererChanneler.name}-channeling-art-replaced-level-${level}`,
                        title: `Channeling Art Replaced - Level ${level} (optional)`,
                        maxSelections: 1,
                        locked: replacedLocked,
                        alertMessage: replacedLocked ? "Locked: Replacement selected" : null,
                        sources: [],
                        currentSelections: currentReplacedSelections
                    });
                    selections.push({
                        name: `${SorcererChanneler.name}-channeling-art-replacement-level-${level}`,
                        title: `Channeling Art Replacement - Level ${level} (optional)`,
                        maxSelections: 1,
                        locked: replacementLocked,
                        alertMessage: replacementLocked ? "Locked: Replaced selection required" : null,
                        sources: [],
                        currentSelections: currentReplacementSelections
                    });
                }
            }
        }
        return selections;
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        const arts = [...SorcererChanneler.#arts];
        const selectionInfo = SorcererChanneler.#getSelectionInfo(character);
        const levels = [1, 6, 14, 18];
        for (const level of levels) {
            if (selectionName == `${SorcererChanneler.name}-channeling-art-level-${level}`) {
                return SorcererChanneler.#getArtOptions(arts, selectionInfo, level);
            }
            if (selectionName == `${SorcererChanneler.name}-channeling-art-replaced-level-${level}`) {
                return SorcererChanneler.#getReplacedArtOptions(arts, selectionInfo, level);
            }
            if (selectionName == `${SorcererChanneler.name}-channeling-art-replacement-level-${level}`) {
                return SorcererChanneler.#getReplacementArtOptions(arts, selectionInfo, level);
            }
        }
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {
        const characterLevel = Number(character.classes.find(c => c.value == "sorcerer").level);
        const levels = [1, 6, 14, 18];
        for (const level of levels) {
            if (level > characterLevel) {
                character.removeSelection(`${SorcererChanneler.name}-channeling-art-level-${level}`);
                character.removeSelection(`${SorcererChanneler.name}-channeling-art-replaced-level-${level}`);
                character.removeSelection(`${SorcererChanneler.name}-channeling-art-replacement-level-${level}`);
            }
        }
    }

    static applyFeatures(features, character, classIndex) {
        const tempFeatures = [];

        // Arts
        const characterLevel = Number(character.classes.find(c => c.value == "sorcerer").level);
        const conModifier = Number(character.getAbilityScoreModifier("constitution"));
        let conModifierLabel = `+ ${conModifier}`;
        if (conModifier == 0) {
            conModifierLabel = "";
        }
        if (conModifier < 0) {
            conModifierLabel = `- ${Math.abs(conModifier)}`;
        }
        const selections = SorcererChanneler.#getSelectionInfo(character).filter(s => !s.replacedLevel);
        for (const selection of selections) {
            const art = SorcererChanneler.#arts.find(d => d.name == selection.value);
            let attackInfo = null;
            if (art.saveAbility) {
                attackInfo = character.getAttackInfo({ target: "dc", attackAbility: "charisma", saveAbility: art.saveAbility });
            }
            let content = art.content;
            let supplement = art.supplement;
            if (art.hasChannelerRoll) {
                content = content.replace("d20 + sorcerer level – spellcaster level", `d20 + ${characterLevel} – spellcaster level`);
                if (supplement) {
                    supplement = supplement.replace("d20 + sorcerer level – spellcaster level", `d20 + ${characterLevel} – spellcaster level`);
                }
            }
            if (art.applyConModifier) {
                content = content.replace("+ Constitution modifier", conModifierLabel);
                if (supplement) {
                    supplement = supplement.replace("+ Constitution modifier", conModifierLabel);
                }
            }
            tempFeatures.push(character.getFeatureCard(
                `${SorcererChanneler.name}-art-${art.name}`, art.title, content, SorcererChanneler.title, attackInfo));
            if (supplement) {
                const supplementCard = character.getFeatureCard(
                    `${SorcererChanneler.name}-art-${art.name}-supplement`, art.title, supplement);
                supplementCard.isSupplement = true;
                tempFeatures.push(supplementCard);
            }
        }

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `subClass-${classIndex}`;
            feature.sourcePropertyValue = SorcererChanneler.name;
            feature.cardSource = SorcererChanneler.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells, classSpellCastingInfo) {
        return classSpellCastingInfo;
    }

    static #getSelectionInfo(character) {
        const items = [];
        const levels = [1, 6, 14, 18];
        for (const level of levels) {
            let selectionName = `${SorcererChanneler.name}-channeling-art-level-${level}`;
            let selections = SorcererChanneler.#getSelection(character, selectionName);
            for (const selection of selections) {
                items.push({
                    value: selection.value,
                    text: selection.text,
                    selectedLevel: level
                });
            }
            selectionName = `${SorcererChanneler.name}-channeling-art-replacement-level-${level}`;
            selections = SorcererChanneler.#getSelection(character, selectionName);
            for (const selection of selections) {
                items.push({
                    value: selection.value,
                    text: selection.text,
                    selectedLevel: level,
                    isReplacement: true
                });
            }
            selectionName = `${SorcererChanneler.name}-channeling-art-replaced-level-${level}`;
            selections = SorcererChanneler.#getSelection(character, selectionName);
            for (const selection of selections) {
                const item = items.find(i => i.value == selection.value);
                item.replacedLevel = level;
            }
        }
        return items;
    }

    static #getSelection(character, selectionName) {
        const values = [];
        const selections = character.selections.find(s => s.name == selectionName)?.values ?? [];
        for (const selection of selections) {
            if (selection.value) {
                values.push(selection);
            }
        }
        return values;
    }

    static #arts = [
        {
            name: "amplify",
            title: "Amplify",
            minLevel: 1,
            content: `
                <p>
                    As a bonus action, the channeler may choose to amplify their next spell.  If the spell deals damage, the size of the damage die is increased by 1.  A d4 becomes a d6, a d6 becomes a d8, and so on up to a maximum size of d12.  The channeler my use 3 sorcery points to increase the damage die by one additional size. Alternatively, an amplified spell requires the targeted creatures to make saving throws against the spell effects at disadvantage.
                </p>
                `
        },
        {
            name: "attenuate",
            title: "Attenuate",
            minLevel: 1,
            saveAbility: "constitution",
            content: `
                <p>
                    As a bonus action, the channeler may choose to continue into subsequent rounds 1 die of damage of the damage die size and damage type from the spell cast that round by the channeler. Affected creatures may make a Constitution saving throw at the end of their turn to end the attenuation.
                </p>
                `
        },
        {
            name: "blur",
            title: "Blur",
            minLevel: 1,
            content: `
                <p>
                    As a bonus action, the channeler may choose to blur their next spell. A spell that ordinarily targets a single creature affects creatures in a 5-foot radius when blurred.  Spells that already have an area of effect have the radius of the area of effect doubled.  Blurred spells that do damage do half damage while saving throws for spells that do not do damage are made at advantage.
                </p>
                `
        },
        {
            name: "dampen",
            title: "Dampen",
            minLevel: 1,
            hasChannelerRoll: true,
            content: `
                <p>
                    Just before a spell or other action with a spell effect manifests, channelers feel a premonitory ripple in the River and sometimes are able to dampen the effects of the spell before it manifests.  As a reaction to a spell being cast of which the channeler is in range, the channeler rolls a d20 + sorcerer level – spellcaster level.  On a result of 8 or higher the spell is successfully dampened.  The channeler may choose to halve the damage of the spell or allow targets to save against the spell’s effects with advantage.
                </p>
                `
        },
        {
            name: "deflect",
            title: "Deflect",
            minLevel: 6,
            hasChannelerRoll: true,
            content: `
                <p>
                    Just before a spell or other action with a spell effect that targets one creature manifests, channelers may sometimes deflect the spell. As a reaction to a spell being cast of which the channeler is in range, the channeler rolls a d20 + sorcerer level – spellcaster level.  On a result of 8 or higher the spell is successfully deflected. Roll a d8 to randomly determine an adjacent square from the targeted creature as the deflection target. If a creature occupies that square, that creature is now the target of the spell, otherwise the spell has no effect.
                </p>
                `
        },
        {
            name: "draw",
            title: "Draw",
            minLevel: 1,
            applyConModifier: true,
            content: `
                <p>
                    Through the Art of Drawing, as an action you channel the energy of the River to yourself or another creature that you touch restoring 1d6 + Constitution modifier hit points. Up to 4 sorcery points may be used to add additional hit points, 1d6 for each sorcery point. Drawing cannot be applied to a construct or undead creature.
                </p>
                `
        },
        {
            name: "echo",
            title: "Echo",
            minLevel: 1,
            content: `
                <p>
                    As an action, the caster can repeat a spell they cast in the previous round.  Spells that deal damage deal half damage as an echo, saving throws for spells that do not do damage are made with advantage.  The echoed spell may target different creatures.
                </p>
                `
        },
        {
            name: "exchange",
            title: "Exchange",
            minLevel: 1,
            saveAbility: "constitution",
            applyConModifier: true,
            content: `
                <p>
                    The Art of Exchange allows you to channel both the flow and dangerous ebb of the River.  As an action, you touch one creature and choose another within 60 feet.  One of the creatures gains 2d6 + Constitution modifier hit points while the other creature loses the same amount.  An unwilling creature may make a Constitution saving throw against your spell DC.  On a successful save the hit point exchange is halved.
                </p>
                `
        },
        {
            name: "focus",
            title: "Focus",
            minLevel: 1,
            content: `
                <p>
                    As a bonus action, the Art of Focus allows you to focus the energies of your next spell attack.  A spell that ordinarily targets an area is focused to target only one creature, but the spells effects are intensified.  For spells that do damage, you may choose to add 2 damage dice to the total.  You may also spend up to 4 sorcery points to add additional damage dice, one for each sorcery point.  Alternatively, Focus causes the creatures affected to have disadvantage on the saving throw for the spell.
                </p>
                `
        },
        {
            name: "immerse",
            title: "Immerse",
            minLevel: 18,
            saveAbility: "dexterity",
            content: `
                <p>
                    The Art of Immersion is the most spectacular and dangerous of all the channeling arts. The channeler chooses a creature within 5 feet and forcibly immerses the creature in the primal River.  The chosen creature becomes the epicenter of an explosion of chaotic forces that expands to fill a 30-foot-radius sphere centered on it.  
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `,
            supplement: `
                <p>
                    The Art of Immersion is the most spectacular and dangerous of all the channeling arts. The channeler chooses a creature within 5 feet and forcibly immerses the creature in the primal River.  The chosen creature becomes the epicenter of an explosion of chaotic forces that expands to fill a 30-foot-radius sphere centered on it.  The channeler and the selected creature (if not the channeler) each have a 50 percent chance to instantly travel to a random plane of existence, avoiding the explosion. Roll 4 times on the damage type table below.
                </p>
                <p>
                    <div style="display:flex;gap:10px;">
                        <div style="flex:1;">
                            <table style="width:100%;">
                                <caption>Immersion Damage Types</caption>
                                <tr>
                                    <th>D20</th>
                                    <th class="no-wrap" style="width:100%;">Damage type</th>
                                </tr>
                                <tr>
                                    <td>1</td>
                                    <td>Acid</td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Bludgeoning</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">3-4</td>
                                    <td>Cold</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">5-6</td>
                                    <td>Fire</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">7-8</td>
                                    <td>Force</td>
                                </tr>
                            </table>
                        </div>
                        <div style="flex:1;">
                            <table style="width:100%;">
                                <caption>Immersion Damage Types (continued)</caption>
                                <tr>
                                    <th>D20</th>
                                    <th class="no-wrap" style="width:100%;">Damage type</th>
                                </tr>
                                <tr>
                                    <td class="no-wrap">9-10</td>
                                    <td>Lightning</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">11-12</td>
                                    <td>Necrotic</td>
                                </tr>
                                <tr>
                                    <td>13</td>
                                    <td>Piercing</td>
                                </tr>
                                <tr>
                                    <td>14</td>
                                    <td>Poison</td>
                                </tr>
                            </table>
                        </div>
                        <div style="flex:1;">
                            <table style="width:100%;">
                                <caption>Immersion Damage Types (continued)</caption>
                                <tr>
                                    <th>D20</th>
                                    <th class="no-wrap" style="width:100%;">Damage type</th>
                                </tr>
                                <tr>
                                    <td>15</td>
                                    <td>Psychic</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">16-18</td>
                                    <td>Radiant</td>
                                </tr>
                                <tr>
                                    <td>19</td>
                                    <td>Slashing</td>
                                </tr>
                                <tr>
                                    <td>20</td>
                                    <td>Thunder</td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </p>
                <p>
                    If the channeler or selected creature fails to avoid the explosion, they take 5d10 damage of each of the indicated damage types. Every other creature in the area must make a DC 17 Dexterity saving throw. On a failed save, each creature takes an amount of damage based on how far away it is from the point of origin, as shown in the following table.
                    <table style="width:100%;">
                        <tr>
                            <th class="no-wrap">Distance from Origin</th>
                            <th style="width:100%;">Damage</th>
                        </tr>
                        <tr>
                            <td class="no-wrap">10 ft. away or closer</td>
                            <td>4d10 of each damage type</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">11 – 20 ft. away</td>
                            <td>2d10 of each damage type</td>
                        </tr>
                        <tr>
                            <td class="no-wrap">21 – 30 ft. away</td>
                            <td>1d10 of each damage type</td>
                        </tr>
                    </table>
                </p>
                <p>
                    On a successful save, a creature takes half as much damage. The Immersion Art is taxing to the channeler (if they survive) and may only be used again after a long rest.
                </p>
                `
        },
        {
            name: "invert",
            title: "Invert",
            minLevel: 6,
            content: `
                <p>
                    As a bonus action, a channeler may practice the Art of Inversion to undo a condition on a creature within 60 feet caused by a spell or other action with a spell effect.
                </p>
                `
        },
        {
            name: "isolate",
            title: "Isolate",
            minLevel: 14,
            hasChannelerRoll: true,
            content: `
                <p>
                    As an action, the channeler chooses a creature within 60 feet and attempts to isolate them from the influence of the River. While the channeler concentrates (as a spell), the creature is isolated from the River and is not affected by spells and may not themselves cast spells. Whenever the creature is the target of a spell or attempts to cast a spell, the channeler rolls a d20 + sorcerer level – spellcaster level.  On a result of 8 or higher, the target remains isolated.  If the creature was the target of a spell, a different target must be chosen.  If the creature attempted to cast a spell, a different action must be chosen.  On a result, of 7 or lower, the channeler loses concentration on the isolation, and the spell takes effect as normal.
                </p>
                `
        },
        {
            name: "reflect",
            title: "Reflect",
            minLevel: 14,
            hasChannelerRoll: true,
            content: `
                <p>
                    The Art of Reflection allows a channeler to turn a spell or other action with spell effect back upon the caster.  As a reaction to a spell being cast of which the channeler is in range, the channeler rolls a d20 + sorcerer level – spellcaster level.  On a result of 8 or higher the spell is successfully reflected.
                </p>
                `
        },
        {
            name: "refract",
            title: "Refract",
            minLevel: 1,
            hasChannelerRoll: true,
            content: `
                <p>
                    In reaction to a spell being cast or other action with a spell effect, but before the result of the action takes effect, channelers feel a premonitory ripple in the River.  The Art of Refraction allows the channeler to alter the damage type of a spell before it manifests.
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `,
            supplement: `
                <p>
                    In reaction to a spell being cast or other action with a spell effect, but before the result of the action takes effect, channelers feel a premonitory ripple in the River.  The Art of Refraction allows the channeler to alter the effects of the spell before it manifests.  As a reaction to a spell being cast that deals damage and of which the channeler is in range, the channeler rolls a d20 + sorcerer level – spellcaster level.  On a result of 4 or higher the spell is successfully refracted.  Roll on the table below to determine the damage type.
                </p>
                <p>
                    <div style="display:flex;gap:10px;">
                        <div style="flex:1;">
                            <table style="width:100%;">
                                <caption>Refraction Effect</caption>
                                <tr>
                                    <th>D20</th>
                                    <th style="width:100%;">Damage type</th>
                                </tr>
                                <tr>
                                    <td>1</td>
                                    <td>No damage (A random effect manifests: Dried leaves, dust, flower petals, a rainbow, …)</td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Acid</td>
                                </tr>
                                <tr>
                                    <td>3</td>
                                    <td>Bludgeoning</td>
                                </tr>
                                <tr>
                                    <td>4</td>
                                    <td>Cold</td>
                                </tr>
                                <tr>
                                    <td>5</td>
                                    <td>Fire</td>
                                </tr>
                                <tr>
                                    <td>6</td>
                                    <td>Force</td>
                                </tr>
                                <tr>
                                    <td>7</td>
                                    <td>Lightning</td>
                                </tr>
                            </table>
                        </div>
                        <div style="flex:1;">
                            <table style="width:100%;">
                                <caption>Refraction Effect (continued)</caption>
                                <tr>
                                    <th>D20</th>
                                    <th style="width:100%;">Damage type</th>
                                </tr>
                                <tr>
                                    <td>8</td>
                                    <td>Necrotic</td>
                                </tr>
                                <tr>
                                    <td>9</td>
                                    <td>Piercing</td>
                                </tr>
                                <tr>
                                    <td>10</td>
                                    <td>Poison</td>
                                </tr>
                                <tr>
                                    <td>11</td>
                                    <td>Psychic</td>
                                </tr>
                                <tr>
                                    <td>12</td>
                                    <td>Radiant</td>
                                </tr>
                                <tr>
                                    <td>13</td>
                                    <td>Slashing</td>
                                </tr>
                                <tr>
                                    <td>14</td>
                                    <td>Thunder</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">15-20</td>
                                    <td>Channeler’s choice</td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </p>
                `
        },
        {
            name: "thin",
            title: "Thin",
            minLevel: 6,
            saveAbility: "constitution",
            content: `
                <p>
                    As an action, a channeler may work to temporarily thin the veil between the material world and the chaotic energies of the River.  While the channeler concentrates on the Art of Thinning, all creatures within 20 feet of the channeler are subject to a random condition.  
                </p>
                <p>
                    (Additional details under Supplemental Materials.)
                </p>
            `,
            supplement: `
                <p>
                    As an action, a channeler may work to temporarily thin the veil between the material world and the chaotic energies of the River.  While the channeler concentrates on the Art of Thinning, all creatures within 20 feet of the channeler are subject to a random condition.  Each creature may attempt a Constitution saving throw to avoid the condition and again at the end of each of their turns.  The channeler is also subject to the effects of thinning but has advantage on the saving throw.  For each creature that fails their save, roll on the table below to determine each creature’s condition.
                </p>
                <p>
                    <div style="display:flex;gap:10px;">
                        <div style="flex:1;">
                            <table>
                                <caption>Thin Condition</caption>
                                <tr>
                                    <th>D20</th>
                                    <th>Condition</th>
                                </tr>
                                <tr>
                                    <td>1</td>
                                    <td>No condition (A random minor effect manifests: The creature hears faint music, sees a ghostly figure, is illuminated by a gentle glow, …)</td>
                                </tr>
                                <tr>
                                    <td>2</td>
                                    <td>Blinded</td>
                                </tr>
                                <tr>
                                    <td>3</td>
                                    <td>Charmed (No effect on the channeler)</td>
                                </tr>
                                <tr>
                                    <td>4</td>
                                    <td>Deafened</td>
                                </tr>
                                <tr>
                                    <td>5</td>
                                    <td>Exhaustion</td>
                                </tr>
                                <tr>
                                    <td>6</td>
                                    <td>Frightened</td>
                                </tr>
                                <tr>
                                    <td>7</td>
                                    <td>Grappled</td>
                                </tr>
                                <tr>
                                    <td>8</td>
                                    <td>Incapacitated</td>
                                </tr>
                            </table>
                        </div>
                        <div style="flex:1;">
                            <table style="width:100%;">
                                <caption>Thin Condition (continued)</caption>
                                <tr>
                                    <th>D20</th>
                                    <th style="width:100%;">Condition</th>
                                </tr>
                                <tr>
                                    <td>9</td>
                                    <td>Invisible</td>
                                </tr>
                                <tr>
                                    <td>10</td>
                                    <td>Paralyzed</td>
                                </tr>
                                <tr>
                                    <td>11</td>
                                    <td>Petrified</td>
                                </tr>
                                <tr>
                                    <td>12</td>
                                    <td>Poisoned</td>
                                </tr>
                                <tr>
                                    <td>13</td>
                                    <td>Prone</td>
                                </tr>
                                <tr>
                                    <td>14</td>
                                    <td>Restrained</td>
                                </tr>
                                <tr>
                                    <td>15</td>
                                    <td>Stunned</td>
                                </tr>
                                <tr>
                                    <td>16</td>
                                    <td>Unconscious</td>
                                </tr>
                                <tr>
                                    <td class="no-wrap">17-20</td>
                                    <td>Channeler’s choice</td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </p>
                <p>
                    The channeler must maintain complete concentration while practicing the Art of Thinning.  They can move and speak but can take no other action. If the channeler loses concentration or chooses to end the effect, or if the creature is no longer in range of the thinning, all conditions are removed at the end of the creatures turn. Thinning is taxing to the channeler and may only be performed once between long rests.
                </p>
                `
        },
        {
            name: "transfer",
            title: "Transfer",
            minLevel: 1,
            content: `
                <p>
                    As a bonus action, the Art of Transference allows the channeler to transfer a spell slot to an allied spellcaster within 60 feet.  The channeler must have an unused spell slot available for the transfer.
                </p>
                `
        },
        {
            name: "translate",
            title: "Translate",
            minLevel: 18,
            hasChannelerRoll: true,
            content: `
                <p>
                    As a reaction to a spell being cast of which the channeler is in range, the channeler rolls a d20 + sorcerer level – spellcaster level.  On a result of 8 or higher, the spellcaster and the spell target exchange places.  The exchange happens after the spell is cast but before it manifests.  If the spell targets a creature, the spellcaster and target exchange places and the original target is affected by the spell as normal. If the spell has an area of effect, the spellcaster is teleported to the center of the area of effect.
                </p>
                `
        }
    ];

    static #getArtOptions(arts, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.selectedLevel == level && !i.isReplacement)
            .map(i => ({ value: i.value, text: i.text }));
        for (const art of arts) {
            let isSelected = currentSelections.some(s => s.value == art.name);
            let isDisabled = false;
            let disabledReason = null;
            if (level == 1 && art.name == "draw") {
                isSelected = true;
                isDisabled = true;
                disabledReason = "Disabled: Required selection at level 1";
            }

            // is selected elsewhere
            const isSelectedElsewhere = selectionInfo
                .some(i => i.value == art.name && (i.selectedLevel != level || i.isReplacement));
            if (isSelectedElsewhere) {
                isDisabled = true;
                disabledReason = "Disabled: Selected at other level or as replacement";
            }

            // is replaced
            const isReplaced = selectionInfo.some(i => i.value == art.name && i.replacedLevel);
            if (isReplaced) {
                isDisabled = true;
                disabledReason = "Disabled: Selection has been replaced";
            }

            if (level >= art.minLevel) {
                options.push({
                    value: art.name,
                    text: art.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: SorcererChanneler.#getArtHtml(art.title, art.content)
                });
            }
        }
        let text = `Channeling Art - Level ${level} (choose 1) ...`;
        if (level == 1) {
            text = `Channeling Art - Level ${level} (choose 2) ...`;
        }
        options.unshift({ value: null, text: text, hideCheckbox: true });
        return options;
    }

    static #getArtHtml(title, content) {
        return `
            <div class="dnd-5e-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/dnd-5e-core/dnd-5e-core.css">
                <h3>${title}</h3>
                <hr/>
                <div class="content">
                    ${content}
                </div>
            </div>
        `;
    }

    static #getReplacedArtOptions(arts, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.replacedLevel == level)
            .map(i => ({ value: i.value, text: i.text }));
        for (const art of arts) {
            const selection = selectionInfo.find(i => i.value == art.name);
            if (selection && selection.selectedLevel < level) {
                const isSelected = selection.replacedLevel == level;
                let isDisabled = false;
                let disabledReason = null;
                if (selection.replacedLevel && selection.replacedLevel != level) {
                    isDisabled = true;
                    disabledReason = "Disabled: Replaced at other level"
                }
                options.push({
                    value: art.name,
                    text: art.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: SorcererChanneler.#getArtHtml(art.title, art.content)
                });
            }
        }
        options.unshift(
            { value: null, text: `Channeling Art Replaced - Level ${level} (optional, choose 1) ...`, hideCheckbox: true });
        return options;
    }

    static #getReplacementArtOptions(arts, selectionInfo, level) {
        const options = [];
        const currentSelections = selectionInfo
            .filter(i => i.selectedLevel == level && i.isReplacement)
            .map(i => ({ value: i.value, text: i.text }));
        for (const art of arts) {
            let isSelected = currentSelections.some(s => s.value == art.name);
            let isDisabled = false;
            let disabledReason = null;

            // is selected elsewhere
            const isSelectedElsewhere = selectionInfo
                .some(i => i.value == art.name && (i.selectedLevel != level || !i.isReplacement));
            if (isSelectedElsewhere) {
                isDisabled = true;
                disabledReason = "Disabled: Selected at other level";
            }

            // is replaced
            const isReplaced = selectionInfo.some(i => i.value == art.name && i.replacedLevel);
            if (isReplaced) {
                isDisabled = true;
                disabledReason = "Disabled: Selection has been replaced";
            }

            if (level >= art.minLevel) {
                options.push({
                    value: art.name,
                    text: art.title,
                    hasDetail: true,
                    isSelected: isSelected,
                    isDisabled: isDisabled,
                    disabledReason: disabledReason,
                    html: SorcererChanneler.#getArtHtml(art.title, art.content)
                });
            }
        }
        options.unshift(
            { value: null, text: `Channeling Art Replacement - Level ${level} (optional, choose 1) ...`, hideCheckbox: true });
        return options;
    }

}
