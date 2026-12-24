## Project Goals + Design Process:
At the beginning of development we wrote down three experience goals, and they guided our decisions throughout the game. The case studies
below show how we worked toward each one:

### Open-Ended Navigation

{% box "Goal" %}
*The game should never explicitly tell players where to go; they have to read the environment and decide on their own path through each area.*
{% endbox %}

{% box "Problem" %}
Without linear level design or explicit indicators, it was difficult to effectively guide players. Early playtests showed players wandering around aimlessly, skipping intended sections, and backtracking when they encountered obstacles.
{% endbox %}

{% box "Iteration" %}
We gathered telemetry data and built heatmaps to track where players naturally went. Areas that were never explored were given more accessible terrain and additional lifeforms, while unexpected detours were strategically blocked off or converted into encouraged routes.
{% gap %}
{% image "venture-heatmaps.png", "Venture Heatmaps", "large" %}

- **Tutorial**: Players were supposed to travel through the circled area but often "cheated" by climbing up the walls. This is one of the few areas we needed players to visit to learn the basics of the climbing system, so we changed the level design to highlight the intended route and strategically placed dangerous lifeforms at the top of the walls.
- **Act 1**: Once players fell to the bottom of the ravine, they struggled to climb back up, and sometimes even changed direction completely to find a path back to the surface. This was frustrating for players, and got in the way of our intended level flow. Instead of trying to prevent falling altogether, we turned it into opportunity by adding a swimming mechanic: players who ended up in the water at the bottom of the ravine were now encouraged to explore the underwater section of the map!
{% endbox %}

{% box "Result" %}
After changing the map, players more frequently completed the tutorial, were more engaged with the environment, and felt like they were accomplishing more — even when they were wandering just as much. We built on this by placing collectables in areas of the map that were still underexplored (like the top of steep pillars), which gave us an additional lever to control pacing and guide players.

{% takeaway %}
Instead of building levels with a specific path in mind, watching where players go and adjusting the environment in response is a great way to build levels that feel intuitive and open-ended.
{% endtakeaway %}
{% endbox %}

<br>

### Accessible Skill-Based Movement

{% box "Goal" %}
*Climbing and exploration should have enough complexity to engage experienced players while remaining enjoyable for someone who just picked up the game.*
{% endbox %}

{% box "Problem" %}
Climbing was our core mechanic, so we wanted it to be difficult enough to keep players engaged throughout the whole game, but initial versions ended up complicated and clunky to use instead. This especially punished new players; many early playtesters struggled to learn the controls and execute them accurately.
{% endbox %}

{% box "Iteration" %}
**Tutorialization:** Early prototypes had no tutorial, which made learning the system difficult. We added an easy section at the start of the environment to teach players the basics, but many playtesters still didn't know what they were supposed to do. We continued iterating and built a separate tutorial level with guided videos.
{% row %}
{% image "tutorial-original.png", "Original Informal Tutorial" %}
{% image "tutorial-2.png", "Final Tutorial Level" %}
{% endrow %} {% caption "Original informal tutorial vs final guided videos" %}

**Input + Controls:** The initial system was overdesigned — it included different buttons for placing climbing anchors on nearby surfaces, throwing them, and dropping them directly below you. We progressively simplified the system into an intuitive two-button setup: left click throws an anchor forward, placing two anchors creates a rope between them, and right click dismisses whatever is selected.

<!-- **Player HUD:** The original UI was crowded and hard to read. We iterated until it was streamlined and added situational prompts for important interactions, like attaching to a rope or seeing the exact distance a new rope placement would reach.
{% row %}
{% image "HUD-original.png", "Original HUD Design" %}
{% image "HUD-final.png", "Final HUD Design" %}
{% endrow %} {% caption "Original vs final HUD design" %} -->

**Acceleration and Game Feel:** Climbing along ropes was initially stiff and unintuitive, partly because we had two different types of ropes: vertical ropes with constant-speed movement and horizontal ziplines with acceleration and friction. I unified the two rope types, computing friction by rope angle and movement direction, then added position snapping, ease-ins, and improved timing.
{% row %}
{% video "rope-upclimb", "Climbing Upward" %}
{% video "rope-downclimb", "Climbing Downward" %}
{% endrow %} {% caption "The same 45° rope climbed upward vs downward. We wanted players to feel the effort of climbing upward." %}

{% endbox %}

{% box "Result" %}
These changes built on each other to create a much more intuitive climbing system. New players picked it up much faster, while experienced players were able to accomplish more impressive feats, quickly chaining ropes together instead of struggling with the UX.

{% takeaway %}
Bad UX isn't the same thing as difficulty. Small changes across a variety of systems can make a better feature for all skill levels.
{% endtakeaway %}
{% endbox %}

<br>

### Co-op As a Necessity

{% box "Goal" %}
*Players should feel like teamwork is essential to staying alive.*
{% endbox %}

{% box "Problem" %}
Early playtests showed players splitting up, failing to collaborate, and feeling like they were letting their partner down. Nothing in the game required working together, so many players didn't bother.
{% image "venture-playtest.png", "Venture Playtest Notes", "small" %}
{% caption "Raw playtest notes from our vertical slice" %}
{% endbox %}

{% box "Iteration" %}
- **Reviving Downed Teammates:** Adding a revive mechanic meant falling no longer meant restarting; your partner could come to the rescue, which turned mistakes into moments of cooperation.
- **Asymmetric Abilities:** We gave each character a different ability; one could place longer ropes (good for horizontal traversal), while the other could jetpack upward (vertical traversal). Players learned that different terrain let different characters shine, and traded off who was in front.
- **Shared Oxygen:** We experimented with a mechanic where players could give their oxygen to a struggling teammate, but the time pressure and cost to the donating player meant players rarely used it. We left it in the game as an option but built co-op around other levers.
{% endbox %}

{% box "Result" %}
In later playtests, pairs stayed together through most of the run and reviving became one of the most-mentioned moments in feedback. Adding a spectator camera while dead and a flashing UI indicator made watching a teammate come to the rescue genuinely exciting.

{% takeaway %}
Telling players they're supposed to cooperate isn't enough. Co-op mechanics have to be obvious, intuitive, and visually rewarding in order for players to consistently choose them.
{% endtakeaway %}
{% endbox %}