/**
 * DH101 Content Repository & State Data
 * Author: Isabel Tse
 * Contains embedded content for offline and static file:// compatibility
 */

const SITE_CONTENT = {
  profile: {
    name: "Isabel Tse",
    course: "DH 101: Introduction to Digital Humanities",
    term: "Fall 2026",
    tagline: "Digital Humanities · Critical Making · Generative Systems",
    bio: "Undergraduate researcher exploring the boundaries of computational culture, algorithmic agency, and humanistic inquiry. This portfolio documents weekly creative reverse-engineering makes, critical reflections, and ethical frameworks for collaborating with artificial intelligence."
  },

  makes: [
    {
      id: "week01",
      weekNumber: 1,
      file: "makes/week01.md",
      reflectionWeek: 2,
      title: "Reverse Engineering: This Person Does Not Exist",
      category: "Critical Making",
      tags: ["Deconstruction", "Algorithms", "Affordances"],
      summary: "A reverse-engineering analysis of This Person Does Not Exist, examining synthetic faces, training data, human decisions, and authorship.",
      reflection: {
        number: 2,
        title: "Patterns vs. The Human Condition",
        prompt: "Reflect 2: Can AI help us define what it means to be human, or does it reduce us to patterns?",
        markdown: `# Week 1, Make #1: Reverse-Engineering a DH / AI Project

**Project Chosen:** *This Person Does Not Exist*  
**Theme:** AI-Generated Images, Data, Algorithms, Human Labor, and Authorship  
**Tool:** StyleGAN

---

## The Artifact

This project examines [This Person Does Not Exist](https://thispersondoesnotexist.com), a website that generates synthetic human faces. The analysis considers how the images are made, the data and systems behind them, the human decisions involved, and what the design communicates about AI-generated images.

## 1. What Is Being Made?

The project outputs images of people who have never lived before: realistic, synthetic images of a person. The images are so hyper-realistic that they can be used for so much. Makes users doubt themselves in recognizing who and what is real. Images are not equivalent to being real.

## 2. What Is the Project Made From? (Data)

The pictures of the faces count as data because the AI is studying certain features. A generator creates brand-new facial images from scratch by combining features it learned from a dataset of real human photos. “The discriminator” compares the generated face against real human photos to spot flaws or tell which is synthetic and which is not. Descriptions, explanations, sourcing (of different features, knowledge that the people generated are not actually real, etc.) seem to be missing. AI only rates appearances in this context. It doesn’t have a personality or real life either. There is no real identity that would make the face belong to a real person.

## 3. Tools, Algorithms, or Systems

StyleGAN is an advanced AI architecture developed by researchers at Nvidia. It uses a generator and a discriminator to train AI together in a continuous loop to improve realism for the product. AI is used in constructing a new person’s face from the code and training by StyleGAN, as it trains massive datasets of real human photos for inspiration. Going into the website and refreshing it every time to create a new face is what’s being guided. The fact that this simulation runs independently without manual approval and is efficient and repetitive shows it is automated.

## 4. Human Labor and Decisions

Researchers at Nvidia who created the StyleGAN architecture likely collected the data because they had to feed the real information so that the AI can automate and create new faces. Computer programs, an open-source library called lib, automatically detected faces and cleaned them up. Human judgment is used to check the AI and faces that bypass certain systems. Humans also use their judgment to guide the data systems for accuracy before it is used to train the larger datasets.

## 5. Design as Argument

The visual choices of *This Person Does Not Exist* seem to be deliberately minimalist, shaping how users interpret the technology. There is no clutter, only a face that pops up on the screen, which could give an unsettling psychological experience. The perfection of AI generation is easy to see because of how accurate the AI can make human features. The fact that you can also refresh the page as much as you would like shows the vast boundaries of the training data. The effortlessness of the generation of different types of people at such an efficient speed also makes it obvious how versatile AI is. The project can make it hard to see how AI may morph backgrounds or smaller, less noticeable features in the wrong way. Also, we do not see any code or information, only pictures of faces, meaning users cannot tell how much data is being used to generate the faces and even things like carbon footprint that is being used with excessive AI.

## Project Reflection

“Making” in the age of AI isn’t just the idea of physically creating something. “Making” can mean that things are being edited by a machine to output a new, synthetic product. The AI of *This Person Does Not Exist* demonstrates the speed and new creative possibilities when machines participate in making since a new face is generated each time you enter that web page. AI can generate variations of people that humans may not think of on their own. At the same time, when machines take over part of the creative process and create everything on its own, effort and intention become less visible in the final product. The *This Person Does Not Exist* makes users question what is really happening since us as humans don’t truly know what people do and do not exist. We cannot see the code or process behind creating new faces. When machines participate in making, authorship is blurred. It is hard to determine who or what deserves credit for the final creation. In the context of *This Person Does Not Exist*, making seems to be the act of shaping something new, with little to no human agency and intention. Overall, there is ambiguity in the meaning of “making” in the age of AI as machines don’t always make the end goal and the process of creation clear.

---

## Weekly Reflection (Reflection 2)

> **Course Prompt (Reflect 2):** Can AI help us define what it means to be human, or does it reduce us to patterns?

AI reduces us to patterns by showing and mirroring many aspects of human behavior and communication. Even though humans are more complicated than the data produced, AI is constantly analyzing and collecting data. It learns how certain demographics interact with it and would curate responses and products based on the recognized patterns humans unconsciously emit. AI takes the similarities between people and understands common human tendencies as well.

We end up being reduced because patterns leave out the individuality and personal meaning humans have. Human identity is shaped by experiences, memories, emotions, and choices that cannot be represented as data. People also change, contradict themselves, and are unpredictable. AI focuses on what we repeatedly do, which turns us into a pattern to continue analyzing. Therefore, AI reduces us to patterns since it treats the data we produce as an adequate representation of who we are rather than the complexities of what it actually means to be human (the things we don't input to its systems).

Tools such as GitHub or an AI assistance, for example, ChatGPT would respond back to you the same way you talk to it. If you talk professionally or in slang, it would respond to fit that vibe and curate personal needs off those specific words, phrases, etc that humans use. I've accepted the fact that AI has such a wide range of data on us.

---

## Attribution & AI Use
- **Tools used:** StyleGAN, This Person Does Not Exist.
- **Human Authoring:** Selected the project for analysis and evaluated its interface, data, labor, and authorship implications.`
    },
    {
      id: "week03",
      weekNumber: 3,
      file: "makes/week03.md",
      reflectionWeek: 3,
      title: "Selfie & Identity",
      category: "Identity & Visuals",
      tags: ["Facial Recognition", "Latent Space", "Identity"],
      summary: "Exploring algorithmic portraiture, latent representations of the self, and what it means to co-construct identity with machine vision.",
      reflection: {
        number: 3,
        title: "Authenticity & Co-Constructed Identity",
        prompt: "Reflect 3: What does “authenticity” mean when identity is co-constructed with AI?",
        markdown: `> **Course Prompt (Reflect 3):** What does “authenticity” mean when identity is co-constructed with AI?

## Weekly Reflection (Reflection 3)

“Authenticity” when identity is co-constructed with AI means that there is an active choice in being and expressing who you are. That there is originality. Especially in whatever is being input into the AI. Authenticity means that there is still recognition in whatever is original and expressed by a person.

Identity is not always created by ourselves alone. Outside sources contribute to the making of each and every individual’s identity: family, culture, education, and technology influence how we think about ourselves. Co-constructing identity with AI is just an influence on ones-self and a change in relationships that help build an identity.

We can still be authentic when being co-constructed with AI because there is still an aspect of using our own thinking and biases when interacting with AI. If an output still represents what a person believes and follows their choices, there is still an aspect of authenticity. Therefore, authenticity is less about creating with AI and more about maintaining autonomy (of thoughts and decisions). AI only acts as a tool for discovery.`
      },
      markdown: `# Week 3, Make #2: Data Self-Portrait & Identity

**Theme:** Algorithmic Representation, Selfhood, and Co-Constructed Identity  
**Tools Used:** Personal data tracking, AI synthesis tools

---

## The Artifact

*A comparison of an AI-generated selfie with a remixed version using personal details.*

---

## Process Notes
### Image Descriptions

**Image 1: AI-Generated Selfie**  
This first image shows a young person with symmetrical features, a neutral expression, and a minimal background. The face is generic but has some features of myself.

**Image 2: Remixed Selfie**  
For this second image, I specified more personal details about my features to tweak the first photo to look more similar to me. The AI smoothed the skin out and changed some features. The most noticeable difference is the change in color palette.

![Side-by-side comparison of the AI-generated selfie and the remixed selfie](assets/images/week03-ai-selfie-pair.png)

### Reflection

When I look at both versions of the AI-generated image, I see myself in the hair and all the features except the eyebrows and face shape. The hair has similar coloring and even the detail of my cowlick, so it’s not completely flat. What’s interesting is that I did not have to describe the fact that I have a cowlick or that I wanted volume at the top of the selfie’s head, yet the AI still got the detail that one side of my hair sits higher up than the other side, which is shown in the second photo. The color on both pictures are different, but the money pieces in the first photo are the same as the ones in my hair and the color in the second photo overall is more accurate. Despite this, there are still differences, especially in the texture of the hair. For both photos, there is no resemblance in the eyebrows or eye color. My eyebrows are a lot thinner than the photos and my eye color is a lighter brown. The first photo has thick eyebrows and dark eyes; the second photo has thicker, arched eyebrows and a medium hazel eye color. If the features were to be separated from the face, it does look similar to mine: the eye, nose, lip shape and size are pretty accurate. I see all these similarities, yet the reason the AI generated image does not look like me is because of the feature placement, proportions, and because I look younger than the AI generated girls.

---

## Weekly Reflection (Reflection 3)

> **Course Prompt (Reflect 3):** What does “authenticity” mean when identity is co-constructed with AI?

“Authenticity” when identity is co-constructed with AI means that there is an active choice in being and expressing who you are. That there is originality. Especially in whatever is being input into the AI. Authenticity means that there is still recognition in whatever is original and expressed by a person. 

Identity is not always created by ourselves alone. Outside sources contribute to the making of each and every individual’s identity: family, culture, education, and technology influence how we think about ourselves. Co-constructing identity with AI is just an influence on ones-self and a change in relationships that help build an identity. 

We can still be authentic when being co-constructed with AI because there is still an aspect of using our own thinking and biases when interacting with AI. If an output still represents what a person believes and follows their choices, there is still an aspect of authenticity. Therefore, authenticity is less about creating with AI and more about maintaining autonomy (of thoughts and decisions). AI only acts as a tool for discovery.

---

## Attribution & AI Use
- **Tools used:** AI text assistance, personal data inventory.
- **Human Authoring:** Selected personal data attributes, guided the reflective inquiry, evaluated the authenticity of outputs.`
    },
    {
      id: "week04",
      weekNumber: 4,
      file: "makes/week04.md",
      reflectionWeek: 4,
      title: "Make #3: Comic and Storytelling",
      category: "Narrative & Text",
      tags: ["Sequential Art","Storytelling","Multimodality","Canva","DALL•E"],
      summary: "Counting the Words: A six-panel comic created with ChatGPT, DALL•E, and Canva examining student writing in \"creative mode\" and the reality of generative drafting.",
      reflection: {
        number: 4,
        title: "AI in Storytelling & Comic Creation",
        prompt: "Reflect 4: Is AI a collaborator, tool, or plagiarist in storytelling?",
        markdown: `> **Course Prompt (Reflect 4):** Is AI a collaborator, tool, or plagiarist in storytelling?

## Weekly Reflection (Reflection 4)

In my opinion, AI is a tool in storytelling because it is a good resource for editing personal ideas. To me, storytelling comes from imagination and original ideas that you, as a person, have. AI is not able to exactly/fully replicate a human's personal vision for a story since it is made up by an individual (and each individual has a different way of thinking). AI is used as a tool to help further develop stories, but having it create the story may go against your own imagination.

For AI to be a collaborator, it would have to help you come up with ideas and then build off combined prompts for an output. AI being a tool is similar to being a collaborator, but without the auto-generated ideas it produces for you. As I learned in Make 3, AI only knows what to output based on my description, yet it would also come up with its own depiction of certain panels. This made it clear to me that it is only used as a tool to visually create my ideas and even condense them down to something more concise.

There will always be a collaboration aspect of AI because you are using it, but I still think that having it as a collaborator means having unintentional biases input into the work and your own personal ideas will not be fully reflected. If AI is used as a tool, it will be more specific to your own ideas and will leave more originality in the final output.`
      },
      markdown: `# Week 4, Make #3: Comic and Storytelling

**Title:** *Counting the Words*  
**Tools Used:** ChatGPT (dialogue drafts), DALL•E and Canva (images + layout)  
**Theme:** Sequential Art, Generative Writing, and the Illusion of "Creative Mode"

---

## The Artifact

![Counting the Words - Six-panel comic showing a student writer activating AI Creative Mode and racing through 4,872 words](assets/images/week04-comic-strip.png)

### Panel Breakdown & Dialogue

* **Panel 1:** The girl sits at her laptop, focused on her work.  
  *Girl:* “Okay… just one hour of writing. I can do this.”
* **Panel 2:** Bubbles and glowing rays suddenly burst from the laptop as streams of words float into the air.  
  *Laptop:* “CREATIVE MODE: ACTIVATED!”
* **Panel 3:** Words swirl wildly around her, filling the room.  
  *Girl:* “OMG! It’s all of my ideas!!!”
* **Panel 4:** She types furiously, fingers flying across the keyboard as more words pour around her.  
  *Girl:* “Don’t stop… don’t stop… I’m on a roll!”
* **Panel 5:** Time flies by—clock hands spin, pages pile up, and she keeps typing.  
  *Girl:* “How has it already been an hour?!”
* **Panel 6:** The laptop screen displays a huge word count.  
  *Laptop:* “WORDS WRITTEN: 4,872”  
  *Girl:* “4,872 words… IN ONE HOUR?!”  
  *Girl:* “I’m never turning off creative mode.”

---

## Weekly Reflection (Reflection 4)

> **Course Prompt (Reflect 4):** Is AI a collaborator, tool, or plagiarist in storytelling?

In my opinion, AI is a tool in storytelling because it is a good resource for editing personal ideas. To me, storytelling comes from imagination and original ideas that you, as a person, have. AI is not able to exactly/fully replicate a human's personal vision for a story since it is made up by an individual (and each individual has a different way of thinking). AI is used as a tool to help further develop stories, but having it create the story may go against your own imagination.

For AI to be a collaborator, it would have to help you come up with ideas and then build off combined prompts for an output. AI being a tool is similar to being a collaborator, but without the auto-generated ideas it produces for you. As I learned in Make 3, AI only knows what to output based on my description, yet it would also come up with its own depiction of certain panels. This made it clear to me that it is only used as a tool to visually create my ideas and even condense them down to something more concise.

There will always be a collaboration aspect of AI because you are using it, but I still think that having it as a collaborator means having unintentional biases input into the work and your own personal ideas will not be fully reflected. If AI is used as a tool, it will be more specific to your own ideas and will leave more originality in the final output.

---

## Studio Reflection: Comic Creation & Process (Counting the Words)

In this comic, I wanted to show how prevalent AI is in writing. I wanted to show that when you first discover it as a tool, you can be amazed as to how efficient and effective it may be. In the comic, not only does the girl write an absurd amount of words within an hour, but all her ideas are gathered, stored, and used in one place at one time. Similarly to how I created the comic, the AI easily generated the story and helped me come up with a baseline for the comic after I presented my ideas to it. 

On the other hand, AI didn’t fully reflect the ideas I had for the comic, leading me to manually continue to design the panels and tweak the dialogue to match my vision. The formatting of some of the panels was also off, as it had some visual errors and a lot of duplicate words. The AI decided what everything would look like and the vision that I had was not shown. 

This also made me realize how AI doesn’t have the same imagination as humans. It can create, but it’s creating a description that it interprets in its own way. Without editing the panels and dialogues after AI, the comic would be messy, not make sense, and may even convey a different message than what I intended it to.

---

## Attribution & AI Use
- **Tools used:** ChatGPT, DALL•E, Canva
- **AI prompts / generation:** Prompted ChatGPT for baseline narrative pacing and sequential dialogue drafts; prompted DALL•E for panel character illustrations.
- **What AI generated:** The initial comic script draft and raw graphic assets.
- **What I changed or decided:** Assembled and re-formatted the visual panels in Canva, removed visual glitches and duplicate words generated by the model, revised dialogue to fit my intended rhythm, and manually directed the storytelling arc.
`
    },
    {
      id: "week05",
      weekNumber: 5,
      file: "makes/week05.md",
      reflectionWeek: 5,
      title: "Make #4: GIF and Remix Culture",
      category: "Identity & Visuals",
      tags: ["Remix","GIF","Authorship","Fair Use","GIPHY"],
      summary: "Explore two iterations of looping media: Attempt 1 (\"Outta there!\" meme-GIF) and Attempt 2 (a true GIF with manual fire effects and camera shake).",
      reflection: {
        number: 5,
        title: "GIF & Remix Culture",
        prompt: "Reflect 5: How does AI alter authorship and remix culture? Who owns AI-made art?",
        markdown: `> **Course Prompt (Reflect 5):** How does AI alter authorship and remix culture? Who owns AI-made art?

## Weekly Reflection (Reflection 5)

AI makes remixing so powerful and automated that we have to reconsider where we draw the boundary between using a tool creatively and having the tool create for us. With traditional art, when a person creates a work, the person is the author. With AI, it can become that a human idea becomes a generated output then edits, leading to the final work.

AI dramatically expands the process of context and authorship because of the difference in scale and automation. Humans must make contributions to own art. This connects to what digital creativity is and the difference between using AI as a tool and delegating a creation to AI. Because AI performs transformations and creations itself, it forces us to reconsider how much human intentions necessary for something to count as genuinely authored. Therefore, ownership of AI-made art is dependent on whether AI was being used as a tool or not.`
      },
      markdown: `# Week 5, Make #4: GIF and Remix Culture

**Tools Used:** GIPHY  
**Theme:** Looping Motion, Remix Culture, and True GIFs vs. Memes

---

## The Artifact

### Attempt 1: "Outta there!" (Meme-GIF)

![Outta there! GIF showing a swirling frog meme with impact lines and a caption](assets/images/week05-outta-there.png)

The GIF shows a picture that moves in a continuous swirling motion. The subject remains the same, but the way the photo moves and the effects add dimension and movement. The loop lasts about 1 second and is continuous.

### Attempt 2 (New Revision): True GIF (Fire & Shaking Loop)

![Second Attempt: True GIF featuring a shaking loop with dynamic fire effects](assets/images/week05-attempt2.gif)

*Second attempt: A versatile, true looping GIF designed for broad contextual use, featuring manually placed fire effects and a rhythmic shaking loop.*

---

## Weekly Reflection (Reflection 5)

> **Course Prompt (Reflect 5):** How does AI alter authorship and remix culture? Who owns AI-made art?

AI makes remixing so powerful and automated that we have to reconsider where we draw the boundary between using a tool creatively and having the tool create for us. With traditional art, when a person creates a work, the person is the author. With AI, it can become that a human idea becomes a generated output then edits, leading to the final work.

AI dramatically expands the process of context and authorship because of the difference in scale and automation. Humans must make contributions to own art. This connects to what digital creativity is and the difference between using AI as a tool and delegating a creation to AI. Because AI performs transformations and creations itself, it forces us to reconsider how much human intentions necessary for something to count as genuinely authored. Therefore, ownership of AI-made art is dependent on whether AI was being used as a tool or not.

---

## Studio Reflection: Looping Motion, Remix, and the GIF (Outta there!)

When an image repeats instead of standing still, it creates something continuous and gives dimension to something that was originally still. Unlike a still image that people just glance at, looping can draw attention to the subject longer because of how there is constant movement. Depending on what is being looped and the movement, there can be meaning in the loop, as its repetitiveness can change the way things are thought out and at the same time, it leaves room for individual interpretation. 

The caption and the swirly moving effect shows the human choice in my GIF since it was changed from the original photo. In terms of automation and pattern, the original photo is in a repeated swirl motion. 

Although I didn’t use AI, I realized how it can complicate ideas of authorship and originality because using a photo that isn’t original is recontextualizing everything. GIF creators are actively reshaping existing media rather than simply consuming and AI is so powerful and automated that we have to reconsider where we draw the boundary between using a tool creatively and having the tool create for us. 

The creation of GIFs has the human connection in the meme and idea part, but because AI can help create it, the process of context and authorship may be blurred because it might not be clear where humans make contributions. There’s a difference between using AI as a tool and delegating creation to it.

---

## Attribution & AI Use
- **Tool used:** GIPHY
- **What I changed/remixed:** I added in a meme description, the borders to better fit the vibe of the statement, and changed the timing of the effect.
`
    },
    {
      id: "week06",
      weekNumber: 6,
      file: "makes/week06.md",
      reflectionWeek: 6,
      title: "Make #5: Compare Voyant vs. GPT Text Analysis",
      category: "Text & Data",
      tags: ["Distant Reading","Voyant Tools","ChatGPT","Text Analysis","Poetry"],
      summary: "Comparing computational text analysis tools on Poe's \"A Dream Within a Dream\": Voyant's statistical word frequencies vs. ChatGPT's generative literary commentary.",
      reflection: {
        number: 6,
        title: "Reading Literature with Machines",
        prompt: "Reflect 6: What do we gain/lose when machines “read” literature for us?",
        markdown: `> **Course Prompt (Reflect 6):** What do we gain/lose when machines “read” literature for us?

## Weekly Reflection (Reflection 6)

When we ask machines/different AI tools to “read” literature for us, we lose the aspect of human thinking and connection to the real world and real experiences. This assignment made me realize that we also lose emotion and imagination in analysis. Machines may reduce literature to numbers and patterns instead of meaning (as shown by Voyant). Other people created original works of literature, and using a machine may take away from the purpose of having humanly-created works of writing: to interpret and find the deeper meaning of the work based on one’s personal thoughts and experiences.

Literature is subjective. A lot of times, its meaning comes from human interpretation based on cultural perspectives and social experiences that machines do not have. Not only do we think less critically, but machines may make literature become less emotional because they are not connecting it to their own feelings like humans tend to do.

On the other hand, we gain deeper insight on certain aspects we might’ve missed. Machines can analyze literature quickly and efficiently, compare and contrast, provide different perspectives, and can assist us in understanding and finding patterns that humans may overlook. Machines are way more efficient than humans and could provide analysis with less bias as well.`
      },
      markdown: `# Week 6, Make #5: Compare Voyant vs. GPT Text Analysis

**Text Analyzed:** [“A Dream Within a Dream” by Edgar Allan Poe](https://www.poetryfoundation.org/poems/52829/a-dream-within-a-dream)  
**Tools Used:** Voyant Tools, ChatGPT  
**Theme:** Distant Reading, Machine Hermeneutics, and Statistical vs. Generative Analysis

---

## The Artifact

### 1. Voyant Tools Analysis (Distant Reading & Word Frequencies)

![Voyant Tools analysis showing cirrus word cloud with dream, weep, god, and document trend lines](assets/images/week06-voyant-analysis.png)

Voyant made it clear that the most common words were *dream*, *weep*, and *god*. I got an insight on literary analysis I wouldn’t have noticed before in terms of word choice and phrases, but I wasn’t given any reasoning or analysis of the poem's meaning. Additionally, the second time I inputted the poem and the prompt, the trends on the right side had changed slightly. Voyant helped with recognizing patterns and specifics on word choice, but did not explain why or what the words meant and contributed to the meaning of the whole poem.

### 2. ChatGPT Analysis (Generative Close Reading)

![ChatGPT literary analysis text explaining themes of impermanence and sand slipping through fingers](assets/images/week06-gpt-analysis.png)

My prompt was:  
> *“Provide a literary analysis of this poem, focusing on the word choice and frequency, imagery/visualization, trends, and themes.”*

GPT immediately gave me pages of paragraphs of analysis about imagery, trends, development, themes, and the poem’s word choice and frequency. I did not get any visuals, but I did get a deeper understanding of meanings as GPT quoted the poem, and provided a deep analysis. Additionally, I had to ask it to shorten the analysis because it went so into depth but got so repetitive that it was eventually losing the prompt instruction. Once I asked it to shorten it, I still got an understanding of the theme of the poem and an overarching literary analysis.

---

## Comparison

Voyant treats the poem as a collection of words and even though I asked for a literary analysis, there was no analysis of the poem’s meaning or explanation of word choices. Voyant did not help me understand the poem whereas GPT takes the whole poem and analyzes everything about it at the same time as zooming into the specifics. GPT’s analysis seems a lot of generic and somewhat repetitive, and the line of authenticity and sources are blurred unlike Voyant.

---

## Weekly Reflection (Reflection 6)

> **Course Prompt (Reflect 6):** What do we gain/lose when machines “read” literature for us?

When we ask machines/different AI tools to “read” literature for us, we lose the aspect of human thinking and connection to the real world and real experiences. This assignment made me realize that we also lose emotion and imagination in analysis. Machines may reduce literature to numbers and patterns instead of meaning (as shown by Voyant). Other people created original works of literature, and using a machine may take away from the purpose of having humanly-created works of writing: to interpret and find the deeper meaning of the work based on one’s personal thoughts and experiences.

Literature is subjective. A lot of times, its meaning comes from human interpretation based on cultural perspectives and social experiences that machines do not have. Not only do we think less critically, but machines may make literature become less emotional because they are not connecting it to their own feelings like humans tend to do.

On the other hand, we gain deeper insight on certain aspects we might’ve missed. Machines can analyze literature quickly and efficiently, compare and contrast, provide different perspectives, and can assist us in understanding and finding patterns that humans may overlook. Machines are way more efficient than humans and could provide analysis with less bias as well.

---

## Studio Observation

Something that I noticed was that both machines interpreted the same prompt differently. Voyant focused on specific words and phrases while GPT did a broader analysis and dove deeper in the whole meaning rather than showing graphs and visuals of the word analysis. Overall, machines are useful for telling us what patterns exist and can give reasons as to why, but humans are better at considering why those patterns matter.

---

## Attribution & AI-Use Statement
* **Text used:** [“A Dream Within a Dream” by Edgar Allan Poe](https://www.poetryfoundation.org/poems/52829/a-dream-within-a-dream) (Poetry Foundation)
* **Tools used:** Voyant Tools, ChatGPT
* **GPT prompt(s):** 
  - *“provide a literary analysis of this poem, focusing on the word choice and frequency, imagery/visualization, trends, and themes”*
  - *“shorten analysis”*
* **What each tool could not do:** Voyant couldn’t give analysis of specific texts and give meanings; GPT couldn’t provide visuals to support the analysis.
`
    },
    {
      id: "week07",
      weekNumber: 7,
      file: "makes/week07.md",
      reflectionWeek: 7,
      title: "Make #6: Build a Digital Map of AI's Infrastructure",
      category: "Geographies & Networks",
      tags: ["Cartography","Google Maps","Supply Chain","Data Feminism","Labor"],
      summary: "An interactive three-layer Google Map revealing the physical realities behind AI: corporate tech headquarters, hyperscale data centers, and cobalt/copper mining sites.",
      reflection: {
        number: 7,
        title: "Global Geographies of AI Infrastructure",
        prompt: "Reflect 7: How does AI reshape global geographies of power, labor, and environment?",
        markdown: `> **Course Prompt (Reflect 7):** How does AI reshape global geographies of power, labor, and environment?

## Weekly Reflection (Reflection 7)

AI reshapes global geographies of power, labor, and environment because it has so much influence on where technology is developed, who controls it, where people work, and which communities and environments suffer and benefit from it. AI seems like something that exists only and mostly online, but underneath the surface, it is a tool that greatly depends on physical resources, human workers, and data centers all around the world.

For example, a company headquartered in the U.S. might develop an AI system using tools and resources that would be manufactured in China. There is a global network in which different places contribute resources but do not necessarily receive equal economic benefit or decision-making power because the connection (corporate headquarters) between human interactions and the internal side of AI is located somewhere else. This also shows how wealthy countries have advantages.

In terms of labor, AI is something that is growing so fast that it changes employment. It automates tasks, changes existing jobs, and leads to many inequalities in the job market. This connects to the cost of AI on the environment. Not only does AI require more human support behind the scenes in gathering materials and feeding it information, but it requires large amounts of electricity, water, and overall physical resources. Data centers use powerful computers and systems to train and operate the AI systems and keep them running. Growing demand for AI can increase pressure on local electricity grids and water supply (especially in areas that might already experience shortages). One more thing is that the environmental costs are very unevenly distributed. Communities near data centers and mining operations may experience more local environmental impacts while the benefits of AI are enjoyed by people farther away.`
      },
      markdown: `# Week 7, Make #6: Build a Digital Map of AI’s Infrastructure

**Interactive Map:** [Explore My Google Map: Global AI Infrastructure](https://www.google.com/maps/d/edit?mid=1tRCqS6NOCigMWHcJOAtt3HKVe4baQoM&ll=0.6093874706701108%2C-48.42457811336271&z=3)  
**Tools Used:** Google My Maps, Perplexity AI, ChatGPT  
**Theme:** Cartography, Supply Chains, Data Feminism, and the Materiality of AI

---

## The Artifact

*A color-coded, multi-layered interactive map tracing the planetary infrastructure of artificial intelligence across three distinct stages of production:*

1. **Corporate Headquarters (Blue):** Surface-level tech campuses concentrated in dense innovation hubs like Silicon Valley.
2. **Hyperscale Data Centers (Green):** Rural, energy-intensive computational complexes that house server racks and cloud processing.
3. **Mining & Extraction Sites (Red):** Mineral extraction centers supplying cobalt, copper, and rare earths required for semiconductor fabrication.

[**→ Click here to open the Interactive Google Map**](https://www.google.com/maps/d/edit?mid=1tRCqS6NOCigMWHcJOAtt3HKVe4baQoM&ll=0.6093874706701108%2C-48.42457811336271&z=3)

---

## Research Documentation

For this project, I chose to map three categories of AI infrastructure: corporate headquarters, data centers, and mining sites. I chose these categories because they reveal different parts of the process behind artificial intelligence. Corporate headquarters shows the surface level of where things happen and connect to the human world, data centers provide computing power and is more internal, and mining sites supply materials used in electronics. I also used Google Maps to organize the locations into three color-coded layers so viewers could compare different parts of the global AI industry.

My research included articles from Time magazine on OpenAI, Microsoft, and other corporate headquarters, the primary websites of tech companies to obtain basic information on location and what the companies are (even the AI Now Institute's website), Amnesty International’s reports on cobalt mining, and a few other sources on the specifics of mining sites, data centers, and their effect on their environment. These sources helped me investigate the physical resources and human labor connected to digital technology. They also helped me understand that AI infrastructure is not limited to the offices of major technology companies, which are more obvious as shown on the map. 

The hardest thing to find was the specific locations of data centers. Some sources described the location as entire countries or states instead of identifying an exact facility. I presume this is because of how sensitive and powerful AI can be, and data in general is, so companies and industries keep it hidden and protected from the public. In addition, it was also difficult to establish direct connections between individual mines and data centers. I had to delve a lot deeper into research to find that relationship.

The most surprising discovery was how much human labor and physical infrastructure can be hidden behind a digital service that is so accessible to everyone anywhere. AI systems require so much electricity and resources that the responsibility is spread across different regions of the world, yet so much information is still hidden from the public. Overall, my research showed me that mapping AI is not just about locating technology companies. It is also about asking whose work makes AI possible, who benefits from it, and whose experiences are overlooked. The gaps in available information became part of my research because they revealed how difficult it can be to see the full system behind AI.

---

## Weekly Reflection (Reflection 7)

> **Course Prompt (Reflect 7):** How does AI reshape global geographies of power, labor, and environment?

AI reshapes global geographies of power, labor, and environment because it has so much influence on where technology is developed, who controls it, where people work, and which communities and environments suffer and benefit from it. AI seems like something that exists only and mostly online, but underneath the surface, it is a tool that greatly depends on physical resources, human workers, and data centers all around the world.

For example, a company headquartered in the U.S. might develop an AI system using tools and resources that would be manufactured in China. There is a global network in which different places contribute resources but do not necessarily receive equal economic benefit or decision-making power because the connection (corporate headquarters) between human interactions and the internal side of AI is located somewhere else. This also shows how wealthy countries have advantages.

In terms of labor, AI is something that is growing so fast that it changes employment. It automates tasks, changes existing jobs, and leads to many inequalities in the job market. This connects to the cost of AI on the environment. Not only does AI require more human support behind the scenes in gathering materials and feeding it information, but it requires large amounts of electricity, water, and overall physical resources. Data centers use powerful computers and systems to train and operate the AI systems and keep them running. Growing demand for AI can increase pressure on local electricity grids and water supply (especially in areas that might already experience shortages). One more thing is that the environmental costs are very unevenly distributed. Communities near data centers and mining operations may experience more local environmental impacts while the benefits of AI are enjoyed by people farther away.

---

## Studio Reflection: Artist Statement

Firstly, at a glance, a pattern is that the different categories of infrastructure are placed in similar regions and conditions to each other. Corporate Headquarters are heavily concentrated in primary tech hubs like Silicon Valley, where it is also very population dense. I noticed that the AI data centers are in more rural places. Due to space and limited information, my map is missing specific components of locations and details for each category and only looks at a select few. Despite this, after looking deeper, it is shown that my map argues that AI is not simply something digital. Although people use it often through websites, apps, and chatbots, these services depend on a global network of physical infrastructure and human labor. 

By mapping corporate headquarters, data centers, and mining sites, I wanted to make a connection between the three and research the things that are usually overlooked and left out of conversations about technology. The map highlights the uneven distribution of AI’s costs and benefits. Major technology companies control many of the decisions surrounding AI development and the surrounding environment of a lot of companies differ, depending on the contribution of the AI system. 

For example, corporate headquarters are placed in populated areas and are in beneficial areas while mining centers negatively affect the people that live in those areas. Mining can affect local environments and communities because of the harsh labor. For example, in the Democratic Republic of the Congo, there are severe labor issues, low pay, and safety hazards. Roughly 15%-30% of the DRC’s cobalt is mined by hand in artisanal mining (ASM), which is smaller scale and unreinforced. This differs greatly from industrial mining (LSM), which is large scale and operated by machines through larger, international countries. You can see this in my map where these conditions are far from corporations in the U.S. and the data centers in China, for instance. In the meantime, people working in data centers are helping to prepare information that AI systems need in less impoverished conditions and areas. 

These relationships raise questions about who has power, who benefits, and who has more or less control over AI systems. My map does not suggest that every location has the same experience though. I believe that if I mapped something else, the investigation as to why certain layers are placed where they are would not be shown and the comparison and connections between the categories of what contributes to AI wouldn’t be as prevalent. 

This project connects to Data Feminism’s ideas about power and visibility because the map challenges the idea that data is neutral. The locations we choose to place companies and categories influence what people see and know. Like if a tech CEO or a mine worker drew the map, the map would be more focused on their line of work and what they know. This leads to more insight on their positions, but also leaves a lot of room for bias.

---

## Attribution & Sources
* **Tech Corporations & Frameworks:**
  - [Anthropic Official Portal](https://www.anthropic.com/)
  - Microsoft Corporation: [Data Residency in Azure Technical Documentation](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/1_data-residency-in-azure-2024-06-20.pdf)
  - [AI Now Institute Research](https://ainowinstitute.org/)
* **Policy & Datacenter Records:**
  - Legislative Information System: *“RD2026 - Data Centers in Virginia - December 9, 2024”* ([LIS Report](https://rga.lis.virginia.gov/Published/2025/RD206))
* **Human Rights & Environmental Investigations:**
  - Amnesty International: *“Democratic Republic of Congo: ‘This is what we die for’: Human rights abuses in the Democratic Republic of the Congo power the global trade in cobalt”* ([Amnesty Document](https://www.amnesty.org/en/documents/afr62/3183/2016/en/))
  - Amnesty International: *“Democratic Republic of the Congo: Industrial mining of cobalt and copper for rechargeable batteries is leading to grievous human rights abuses”* ([Amnesty Press](https://www.amnesty.org/en/latest/news/2023/09/drc-cobalt-and-copper-mining-for-batteries-leading-to-human-rights-abuses/))
  - NPR: *“How ‘modern-day slavery’ in the Congo powers the rechargeable battery economy”* by Siddharth Kara ([NPR Feature](https://www.npr.org/sections/goatsandsoda/2023/02/01/1152893248/red-cobalt-congo-drc-mining-siddharth-kara))
  - Time Magazine: *“Inside OpenAI’s Reboot”* ([Time Interview](https://time.com/article/2026/08/26/openai-sam-altman-interview/))
* **Labor & Global Economics:**
  - International Labour Organization: *“Disruption without dividend? - How the digital divide and task differences split GenAI’s global impact”* ([ILO Report](https://www.ilo.org/publications/disruption-without-dividend-how-digital-divide-and-task-differences-split))
  - International Labour Organization: *“Mind the AI Divide”* ([ILO Publication](https://www.ilo.org/publications/mind-ai-divide))
  - Rest of World: *“The hidden Kenyan workers training China’s AI models”* ([Rest of World](https://restofworld.org/2025/kenya-china-ai-workers/))
  - Rest of World: *“Growth without work: The human cost of the AI revolution”* ([Rest of World](https://restofworld.org/2026/ai-jobs-economy-impact/))
* **AI Assistance:**
  - Used Perplexity and ChatGPT to locate primary source filings on specific coordinates and environmental conditions of mining sites and data center clusters.
`
    },
    {
      id: "week08",
      weekNumber: 8,
      file: "makes/week08.md",
      reflectionWeek: 8,
      title: "Make #7: Networks of Knowledge and Power",
      category: "Geographies & Networks",
      tags: ["Network Analysis","Kumu","Supply Chain","Power Structures","Visibility"],
      summary: "Mine to AI: The Hidden Supply Chain. An interactive Kumu network visualization mapping the physical and human dependencies of artificial intelligence.",
      reflection: {
        number: 8,
        title: "Visibility and Invisibility in Networks",
        prompt: "Reflect 8: Who is visible/invisible in AI networks? How does visualization reveal or obscure power?",
        markdown: `> **Course Prompt (Reflect 8):** Who is visible/invisible in AI networks? How does visualization reveal or obscure power?

## Weekly Reflection (Reflection 8)

AI networks involve many people and resources but they are not equally visible. On the surface, people usually see the large tech companies, engineers, and AI tools instead of the people and resources behind them. For example, AI depends on workers who review and feed data to train the algorithms. It also depends on artwork, writing, and other information that is curated by humans. In addition, AI required data centers, electricity, water, and other natural resources to operate. These parts are often more invisible.

Visualization can help reveal these hidden connections by showing how data, workers, companies, and resources are connected. You get to see which companies and countries have the most power, the type of labor behind AI creation, etc. This helps us understand who contributes and benefits from AI.

However, visualization can also hide important information/details depending on the focus. An example where visualization obscures power is that if there is more focus on the creation of batteries and chips like CPUs or GPUs, there is less focus on the companies and mining aspect; like how the lithium for batteries is extracted from the ground and what companies from what countries control it. In Chile, the mines are controlled by multiple joint countries and most economic revenue goes to them (companies like Mitsubishi). Another example would be in my own AI networking map. My focus was on the process from mine to the community. This blurs the line of economic aspects and affects that AI has.

Therefore, it is important to look beyond what is immediately visible through visualization because it can help us understand AI networks on a deeper level since the way AI is presented can influence how people understand and judge the technology.`
      },
      markdown: `# Week 8, Make #7: Networks of Knowledge and Power

**Network Visualization:** [Explore the Interactive Kumu Map: Mine to AI: The Hidden Supply Chain](https://kumu.io/tse-i1/networks-of-knowledge-and-power-ai-supply-chains#mine-to-ai-the-hidden-supply-chain)  
**Tools Used:** Kumu.io  
**Theme:** Network Analysis, Supply Chains, Materiality, and the Politics of Visibility

---

## The Artifact

*An interactive network graph mapping the complex web of raw materials, manufacturers, semiconductor fabricators, cloud providers, and affected communities:*

[**→ Open the Interactive Kumu Network: "Mine to AI: The Hidden Supply Chain"**](https://kumu.io/tse-i1/networks-of-knowledge-and-power-ai-supply-chains#mine-to-ai-the-hidden-supply-chain)

---

## Network Analysis

AI is not just technology. It is a network of material resources, human knowledge and input, investment, and a series of decisions. Mapping these relationships reveals the things that are less visible in a network and that they are actually the most essential. 

In my map, data centers appear to be the most highly connected nodes because they link the manufacturers, cloud companies, and electricity providers together. This is significant because it helps us identify which nodes can reach the rest of the network through shorter paths and where AI really starts coming to life. 

Five major clusters/groups emerged:
1. **Raw Materials:** Mineral extraction and raw resources.
2. **Manufacturers:** Physical hardware assembly and processing.
3. **Chips:** Semiconductor design and silicon fabrication.
4. **AI & Cloud Companies:** Proprietary model developers and cloud infrastructure.
5. **Energy & Communities:** Regional power grids, local water tables, and front-line populations.

These clusters show the different stages of AI production and demonstrate that they depend on one another in a continuous cycle to get to the end result. For example, data centers require both computing equipment and energy groups. 

Something that was surprising to me when creating this map was that AI’s digital appearance seems to hide its physical requirements throughout the whole network. This includes labor and human interactions from the beginning (mining) to the end (AI users). This made me realize that my network does not fully represent individual workers, transportation and shipping logistics, water and electricity depletion, or electronic waste disposal. Some connections represent general industry pathways rather than direct details and information. Therefore, the visualization reveals how there are a lot of things that cannot be represented by the entire AI supply chain or prove that every relationship has equal influence.

---

## Weekly Reflection (Reflection 8)

> **Course Prompt (Reflect 8):** Who is visible/invisible in AI networks? How does visualization reveal or obscure power?

AI networks involve many people and resources but they are not equally visible. On the surface, people usually see the large tech companies, engineers, and AI tools instead of the people and resources behind them. For example, AI depends on workers who review and feed data to train the algorithms. It also depends on artwork, writing, and other information that is curated by humans. In addition, AI required data centers, electricity, water, and other natural resources to operate. These parts are often more invisible.

Visualization can help reveal these hidden connections by showing how data, workers, companies, and resources are connected. You get to see which companies and countries have the most power, the type of labor behind AI creation, etc. This helps us understand who contributes and benefits from AI.

However, visualization can also hide important information/details depending on the focus. An example where visualization obscures power is that if there is more focus on the creation of batteries and chips like CPUs or GPUs, there is less focus on the companies and mining aspect; like how the lithium for batteries is extracted from the ground and what companies from what countries control it. In Chile, the mines are controlled by multiple joint countries and most economic revenue goes to them (companies like Mitsubishi). Another example would be in my own AI networking map. My focus was on the process from mine to the community. This blurs the line of economic aspects and affects that AI has.

Therefore, it is important to look beyond what is immediately visible through visualization because it can help us understand AI networks on a deeper level since the way AI is presented can influence how people understand and judge the technology.

---

## Studio Reflection: Artist Statement

My network, *Mine to AI: The Hidden Supply Chain*, reveals the physical and human systems behind artificial intelligence. I wanted to challenge the idea that AI is simply digital, and disconnected from the natural environment so I connected mining regions, raw materials, manufacturing, technology companies, data centers, and affected communities to my network to reveal how AI depends on a global system of resources, labor, infrastructure, and investment.

My network displays visible forms of power through central companies such as Google and OpenAI, and manufactures critical components like digital/physical chips, etc. These connections make it easier to recognize the influence natural resources have on AI. It is not just something that is easy to create and use. 

On the other hand, workers, mining communities, and users are a bit more invisible. They are not the main subjects and focus on the network and act more as subcategories that are less focused on. I included them to emphasize that there are people and categories that have less influence over major business decisions. Their position in the network raises questions about who receives benefits and who bears costs in the making of AI.

If the network was structured differently, there would be different limitations and relationships. There could be different colors, categories/elements, and connections that can overall just change the way someone may read and decipher the map. For example, if I organized the network around something more specific like what the companies choose to invest in instead of the way material flows, different companies would appear central and I would not be proving the point that AI is more than just a machine, it is connected to more natural resources than people think. 

Ultimately, this network shows that visualizations aren’t neutral whatsoever. The relationships that I choose to include influence which forms of power become visible and which remain hidden.

---

## Attribution & Tools
- **Tool used:** Kumu.io (Causal & Systems Mapping)
- **Data & Research:** Synthesized supply chain disclosures from major semiconductor fabricators, cloud providers, environmental studies, and human rights reports.
`
    },
    {
      id: "week09",
      weekNumber: 9,
      file: "makes/week09.md",
      reflectionWeek: 9,
      title: "Make #8: Build a Bot or Generator with a No-Code AI Tool",
      category: "Bots & Code",
      tags: ["Chatbots", "Procedural Generation", "Satire"],
      summary: "A no-code AI image-generation project documenting iterative prompts for a floating medieval kingdom.",
      reflection: {
        number: 9,
        title: "Creativity in Endless Generation",
        prompt: "Reflect 9: What is creativity when AI can generate endlessly? Where is the human in generative work?",
        markdown: `> **Course Prompt (Reflect 9):** What is creativity when AI can generate endlessly? Where is the human in generative work?

## Weekly Reflection (Reflection 9)

Because AI can generate endlessly, creativity is more than just producing something new or visually appealing. It means having an original idea, experimenting with different possibilities, and making decisions about what you want to create. Even though AI can generate endless images, not every result represents what someone actually imagines. This shows how important human creativity and input is in terms of art.

In generative work, humans come up with original ideas and pave the direction it should go. In my project, for example, I imagined a medieval kingdom in the clouds and decided what elements to include, what vibe there should be, etc. I also made decisions on changing the perspective, lighting, and overall atmosphere to get it as close to my imagination as possible. Like I introduced a balcony perspective because I wanted the world to feel smaller and the viewer feel more like they are in it. These decisions came from my own imagination, rather than AI dividing everything independently.

My experience building this was interesting because I could see how the simplest instruction on a change could produce a completely different image. I started with a very basic idea and told it to change simple things, but the AI still went ahead and changed more. I had control over the direction of where the images would go, but not complete control over the final results. I could decide what I wanted to change, what I wanted to include, but AI sometimes interpreted my prompts differently than I intended and it would add details I didn’t ask for. And even if I were to be specific, the way that I interpret my description of my vision is very different from how the AI or someone else may view it. This made me struggle because I didn’t know how to make the AI produce what I wanted it to.`
      },
      markdown: `# Week 9, Make #8: Build a Bot or Generator with a No-Code AI Tool

**Theme:** No-Code AI Tools and Image Generation  
**Tool:** DALL·E

---

## The Artifact

### Process: Prompts Entered into DALL·E in Chronological Order

1. Create a floating medieval kingdom in the clouds with waterfalls, islands spread out, hues of light, simple colors, and make it feel magical.
2. Center one of the islands and make it bigger and taller.
3. Make the central focus be a castle.
4. Add a pop of color.
5. Add some blue hues to the clouds.
6. Expand it and fill the scene with brighter light.
7. Make it look less artificial and clear.
8. Zoom into it a little more.
9. Make it have a more timeless feel.
10. Change the angle so it doesn’t look too crowded.
11. Change the color scheme.
12. Make it seem like you’re looking out another window or building.
13. Add some floating ships.
14. Make it feel more magical.
15. Change the color scheme again.

![A floating medieval castle and islands among bright clouds](assets/images/week09-medieval-kingdom.png)

---

## Weekly Reflection (Reflection 9)

> **Course Prompt (Reflect 9):** What is creativity when AI can generate endlessly? Where is the human in generative work?

Because AI can generate endlessly, creativity is more than just producing something new or visually appealing. It means having an original idea, experimenting with different possibilities, and making decisions about what you want to create. Even though AI can generate endless images, not every result represents what someone actually imagines. This shows how important human creativity and input is in terms of art. 

In generative work, humans come up with original ideas and pave the direction it should go. In my project, for example, I imagined a medieval kingdom in the clouds and decided what elements to include, what vibe there should be, etc. I also made decisions on changing the perspective, lighting, and overall atmosphere to get it as close to my imagination as possible. Like I introduced a balcony perspective because I wanted the world to feel smaller and the viewer feel more like they are in it. These decisions came from my own imagination, rather than AI dividing everything independently. 

My experience building this was interesting because I could see how the simplest instruction on a change could produce a completely different image. I started with a very basic idea and told it to change simple things, but the AI still went ahead and changed more. I had control over the direction of where the images would go, but not complete control over the final results. I could decide what I wanted to change, what I wanted to include, but AI sometimes interpreted my prompts differently than I intended and it would add details I didn’t ask for. And even if I were to be specific, the way that I interpret my description of my vision is very different from how the AI or someone else may view it. This made me struggle because I didn’t know how to make the AI produce what I wanted it to.

---

## Attribution & AI Use
- **Tools used:** Generative Image Model (Text-to-Image)
- **Human Authoring:** Originated the conceptual world-building, selected the visual motifs, directed the camera perspective (balcony view), refined lighting conditions, evaluated iterations, and established creative constraints.
- **AI Contribution:** Produced raw candidate renderings based on textual descriptions and synthesized cloud and architectural textures.`
    },
    {
      id: "week10",
      weekNumber: 10,
      file: "makes/week10.md",
      reflectionWeek: 10,
      title: "Make #9: Games and Play",
      category: "Interactive Media",
      tags: ["Game Design","Twine","Prompt Engineering","Interactive Fiction"],
      summary: "the perfect lyrics: An interactive Twine branching story exploring prompt engineering, 120bpm music lyric creation, and human-AI creative collaboration.",
      reflection: {
        number: 10,
        title: "Games, Rules, and Interactive Play",
        prompt: "Reflect 10: How does AI change our relationship to play, rules, and narrative?",
        markdown: `> **Course Prompt (Reflect 10):** How does AI change our relationship to play, rules, and narrative?

## Weekly Reflection (Reflection 10)

AI changes our relationship to play, rules, and narrative by making games more interactive and adaptable. In terms of playing games, traditionally, games follow rules created by developers, and players make choices within those boundaries. However, with how extensive AI can be and having it in hand, AI changes how these rules work by allowing games to respond to players actions, adjust difficulty, and create new challenges.

AI can make games more personalized because it stores patterns and data to make future decisions. Players can interact with AI and will respond differently because there is a blurred line between what is and is not allowed in game rules. This makes games feel less predictable. This also changes the player's relationship with control because the game no longer has restrictive boundaries. Therefore, AI changes our relationship to games by not making players out to always follow a predetermined story and more like participants that shape the gaming experience.

It also raises questions about who has control over a game: the developer, player, or is it fully AI, and what boundaries can AI produce? Play becomes less predictable because the interactions change completely when AI is implemented into gaming. Additionally, when AI is implemented, there begins a question of originality within creativity. It makes me wonder if the thing that is creating the game is truly AI because it is the one doing things its own way and interpretations while humans are the ones adjusting and working with it. Yes, we try to get results from AI that meet our expectations, but if we are the ones always changing our thoughts and phrasing, does that mean we are the ones creating it when we conform to AI interpretation? AI has infinite possibilities and can help with tuning one's imagination and making it reality, but can also limit our creativity because we have to work with what is given to us, not using our own creative interpretations.`
      },
      markdown: `# Week 10, Make #9: Games and Play

**Game Title:** *the perfect lyrics*  
**Concept:** *Concept B: The Prompt Engineer*  
**Tools Used:** Twine (Harlowe), AI Assistance (brainstorming & logic)  
**Theme:** Interactive Fiction, Branching Logic, Prompt Engineering, and Co-Authorship

---

## The Artifact

*An interactive branching Twine game where players step into the shoes of a music student collaborating with an AI prompt engineer to write upbeat lyrics (120 bpm) for an instrumental track.*

* **Play Online on Twine:** [**Launch "the perfect lyrics" on Twine**](https://twinery.org/2/#/stories/592561e5-f5f1-4b3d-98b6-5a156db877a7/play)
* **Local Story Archive:** \`the perfect lyrics (1).html\`

---

## Design Statement

My game, *“the perfect lyrics,”* is a game designed to visually show how AI may respond to prompts through certain human interactions with it. It explores the relationships between human creativity and artificial intelligence through the experience of creating a song. 

In my game, the player is given a music assignment and has already created the instrumental but is struggling to write the lyrics. So, the player decides to use AI to help them create happy, upbeat lyrics that fit a tempo of 120bpm. However, the AI doesn’t immediately produce what the player wants, forcing them to experiment with different prompts and instructions. 

The most important choices in the game involve deciding how much information to give the AI, whether to correct its mistakes, accept its creative suggestions, etc. When AI generates lyrics that don’t fully demonstrate the human’s creative vision and expectations, the player must decide whether to revise the prompt or accept the result. These choices matter because they demonstrate how different approaches in communicating with AI can influence output. 

Using Twine helped me branch everything together, which also supports the theme of allowing players to see the different ways of working with AI. Instead of simply reading about the difficulties of using AI creatively, I feel like my game helps with understanding the complexity and choices made in accepting AI’s contributions. This game also makes humans/players treat the process as a collaboration. 

Overall, my game explores the idea that AI can be a useful creative tool, but it doesn’t always understand human intentions and interpretations. It requires human direction, adjustments, and personal judgement to produce something meaningful and fitted to our expectations. This raises the question about how game circles may change after AI is implemented. AI changes the field of creativity and authorship of games, especially when using it to help. Even though the game could be a person’s idea, they aren’t creating it by themselves, using their exact imagination. AI does its own interpreting and makes people question originality. Ultimately, the game suggests that creativity doesn’t necessarily belong to humans or AI, but can develop through their interaction.

---

## Weekly Reflection (Reflection 10)

> **Course Prompt (Reflect 10):** How does AI change our relationship to play, rules, and narrative?

AI changes our relationship to play, rules, and narrative by making games more interactive and adaptable. In terms of playing games, traditionally, games follow rules created by developers, and players make choices within those boundaries. However, with how extensive AI can be and having it in hand, AI changes how these rules work by allowing games to respond to players actions, adjust difficulty, and create new challenges.

AI can make games more personalized because it stores patterns and data to make future decisions. Players can interact with AI and will respond differently because there is a blurred line between what is and is not allowed in game rules. This makes games feel less predictable. This also changes the player's relationship with control because the game no longer has restrictive boundaries. Therefore, AI changes our relationship to games by not making players out to always follow a predetermined story and more like participants that shape the gaming experience.

It also raises questions about who has control over a game: the developer, player, or is it fully AI, and what boundaries can AI produce? Play becomes less predictable because the interactions change completely when AI is implemented into gaming. Additionally, when AI is implemented, there begins a question of originality within creativity. It makes me wonder if the thing that is creating the game is truly AI because it is the one doing things its own way and interpretations while humans are the ones adjusting and working with it. Yes, we try to get results from AI that meet our expectations, but if we are the ones always changing our thoughts and phrasing, does that mean we are the ones creating it when we conform to AI interpretation? AI has infinite possibilities and can help with tuning one's imagination and making it reality, but can also limit our creativity because we have to work with what is given to us, not using our own creative interpretations.

---

## Studio Reflection: Artist Statement

I learned that games communicate ideas in different ways than traditional writing. Instead of simply explaining a situation, interactive games allow players to actively participate and make decisions that influence the experience. I learned that choices are important because they give the player a sense of involvement and allow them to explore different outcomes. 

In my game, the player experiences the challenges of communicating with AI by deciding how to write prompts, correct mistakes, and respond to unexpected results to get to what they need. AI collaborations helped me through the process, especially when brainstorming ideas and learning how to use Twine. However, I still had to make creative decisions myself, similar to in the game, I had to decide what the player would experience, what problems AI would create, and what message the ending would communicate. I learned that using AI does not mean giving up human creativity though, since someone still needs to guide the process and evaluate the results. 

One thing I would do differently is that I would plan the branching structure first, before building it on Twine. I found it challenging to connect choices properly when going straight into it with half a plan. I also found it hard to choose what decisions the player makes, since I had to consider what was meaningful. It also took a while to figure everything out from working Twine to linking each choice. I would’ve had a better plan so I had more time to add more choices. 

One more thing I would do differently is experiment with more possible outcomes since it seems like a pretty short game. It would be nice to have a little bit more purpose and challenge. Overall, this project helped me understand how games can explore human-AI relationships through interaction, rather than explanation.

---

## Attribution & AI Use
- **Tool used:** Twine (Harlowe story format)
- **AI collaboration:** Used AI to brainstorm interactive narrative branches, lyric generation examples, and help troubleshoot Twine variable macros.
- **What human authored:** Designed the overall scenario, created all branching choices, authored all player decisions, evaluated results, and shaped the philosophical message of the game.
`
    },
    {
      id: "week11",
      weekNumber: 11,
      file: "makes/week11.md",
      reflectionWeek: 11,
      title: "Make #10: AI & Labor",
      category: "Ethics & Labor",
      tags: ["Digital Labor", "Content Moderation", "Canva", "Ghost Work", "NDAs"],
      summary: "Category A: Content Moderation — A visual Canva slideshow investigating third-party contracting, psychological trauma, NDAs, and corporate profit vs. worker wages.",
      reflection: {
        number: 11,
        title: "The Invisible Labor of AI & Content Moderation",
        prompt: "Reflect 11: Who does the invisible work of AI, and who profits from it?",
        markdown: `> **Course Prompt (Reflect 11):** Who does the invisible work of AI, and who profits from it?

## Weekly Reflection (Reflection 11)

Behind AI is thousands of human workers who help make those systems function. Content moderators and outsourced workers review harmful material, organize information, and help train and improve AI systems. Many of these workers are employed through third-party companies often in the Philippines and India. Although their work is essential, they frequently remain hidden from the people using these technologies.

Meanwhile, large tech companies and social media platforms benefit financially from those people’s labor. They have guard-rails and improved products that are very visible from the surface. Outsourcing companies also earn money by providing these services and labor. This creates an imbalance. Workers perform the difficult and often overlooked labor, while larger companies receive the recognition and financial benefits. Ultimately, AI is not independent. It relies on human labor whose contributions are essential, yet undervalued.`
      },
      markdown: `# Week 11, Make #10: AI & Labor

**Category:** *Category A: Content Moderation*  
**Format:** Canva Visual Presentation / Research Dossier  
**Author:** Isabel Tse (DH 101)  
**Theme:** Invisible Human Labor, Third-Party Outsourcing, Psychological Toll, and Algorithmic Safety

---

## The Artifact

*A structured visual presentation created in Canva examining the hidden human workforce behind AI content moderation, challenging the assumption that algorithmic platforms operate independently of human labor.*

### Slide & Structural Breakdown
1. **The Myth of Full Automation:** Demonstrating why artificial intelligence cannot identify and remove harmful content on its own, and why human judgment and contextual analysis remain indispensable.
2. **The Outsourced Workforce:** How major technology companies distance themselves from labor liabilities by outsourcing moderation through third-party contracting firms (highlighted by NYU Stern and Harvard JOLT research).
3. **Working Conditions & Psychological Cost:** Documenting the demanding performance expectations, rapid quota enforcement, and severe psychological distress experienced by front-line workers with inadequate mental health support.
4. **Economic Asymmetry & NDAs:** Analyzing the sharp disparity between multi-billion-dollar corporate tech revenues and the low wages paid to content moderators protected behind strict non-disclosure agreements.
5. **Corporate Responsibility & Future Safeguards:** Calling for fair wages, dignified working conditions, transparency, and systemic platform accountability.

---

## Research Notes

My research focuses on the people behind content moderation and the labor required to keep AI systems and social media platforms safe. I used articles and research from NYU Stern, Yale, Time, and other online sources. I also used publications from the Harvard Journal of Law and Technology. 

One of the most important things I learned is that content moderation is not completely automated. Although AI can identify certain types of harmful content, human moderators are still needed to make decisions that require context and judgement. Moderators help train AI systems, which make their work an important part of how these technologies develop. Many moderators are outsourced through third-party companies rather than directly employed by the major platforms as well. Research from NYU Stern and Harvard highlight how this arrangement can separate workers from the companies benefiting from their labor. 

The hardest thing to find would be first-hand accounts of working conditions because workers don’t really discuss it. I also had trouble finding exact comparisons between wages and profits companies receive, I mostly got estimates and trends. They are under strict NDAs. 

The most surprising part of my research was coming across the psychological and economic cost of the labor. I learn that workers experience difficult working conditions, demanding performance expectations, and insufficient psychological support. Meanwhile, companies benefit from moderation because it helps maintain safer platforms, protect reputations, and creates environments that attract users and advertisers. Content moderation is also connected to financial incentives. Workers are severely underpaid while companies make billions of dollars in revenue. 

Overall, my research showed me that AI depends on human work that is often overlooked. This raises questions about corporate responsibility, worker protection, and who actually benefits from content moderation.

---

## Design Statement

I chose to create a Canva slideshow because it allowed me to present information in a visual, organized way. I wanted to combine images, statistics, and short explanations to make a complicated topic with many parts to it, easier to understand. Rather than overwhelming viewers with squished up infographic pictures, I focused on a different aspect of content moderation on each slide. This includes what the work involves, the conditions, experience, rules, etc. 

My intended audience are students and everyday users of social media and AI who may not realize how much human labor exists behind the screen. Many people assume that AI automatically identifies and removes harmful content. However, human moderators still play an essential role in making divisions, reviewing material, and helping train AI. I wanted to challenge the assumption that AI operates independently of people. 

Visually, I wanted to show the complicated, yet organized nature of AI in the slides through formatting. Ultimately, I want viewers to feel more sympathy and be more aware of the human cost of AI and question who is responsible for maintaining these systems. I hope the slideshow encourages people to think more critically about the technology they use and recognize the importance of fair wages, better working conditions, transparency, etc.

---

## Weekly Reflection (Reflection 11)

> **Course Prompt (Reflect 11):** Who does the invisible work of AI, and who profits from it?

Behind AI is thousands of human workers who help make those systems function. Content moderators and outsourced workers review harmful material, organize information, and help train and improve AI systems. Many of these workers are employed through third-party companies often in the Philippines and India. Although their work is essential, they frequently remain hidden from the people using these technologies.

Meanwhile, large tech companies and social media platforms benefit financially from those people’s labor. They have guard-rails and improved products that are very visible from the surface. Outsourcing companies also earn money by providing these services and labor. This creates an imbalance. Workers perform the difficult and often overlooked labor, while larger companies receive the recognition and financial benefits. Ultimately, AI is not independent. It relies on human labor whose contributions are essential, yet undervalued.

---

## Studio Reflection: Content Moderation & Corporate Profits

My research reveals that the high-tech, “frictionless” perception of AI often hides the human labor that makes it possible. Content moderation is not automated—it is powered by low-wage workers who are exposed to disturbing and harmful content daily so that users and AI models are protected from it. These workers often face low wages, long shifts, strict performance targets, and a lack of adequate mental health support. Strict Non-Disclosure Agreements (NDAs) further silence them, preventing them from speaking out about their working conditions. By understanding this, it shows that AI is not a completely self-sufficient system, but one that is built on the exploitation of invisible labor.

This visual project highlights the systemic nature of this labor by breaking down where it happens, who performs it, and why it remains hidden. By bringing attention to the human cost of AI, it challenges the idea of AI being purely autonomous and encourages us to consider the ethical responsibilities of tech companies toward the workers who sustain their platforms.

---

## Attribution & Sources
* **Scholarly & Legal Research:**
  - NYU Stern Center for Business and Human Rights: Research on third-party contracting and content moderation.
  - Harvard Journal of Law & Technology: Publications on digital platform liability and labor isolation.
  - Yale University & Time Magazine investigative reports on platform safety and ghost labor.
* **Design Tools:**
  - Canva (presentation design, typography, layout)`
    },
    {
      id: "week12",
      weekNumber: 12,
      file: "makes/week12.md",
      reflectionWeek: 12,
      title: "Make #11: AI & Ecology",
      category: "Sustainability",
      tags: ["Ecology", "Carbon Footprint", "Infographic", "GPT-3", "Data Feminism"],
      summary: "Track A: Carbon Footprint Visualization — An infographic and research dossier analyzing the physical carbon emissions of training GPT-3 (~522 tons CO2) vs. everyday equivalents.",
      reflection: {
        number: 12,
        title: "AI & Ecological Sustainability",
        prompt: "Reflect 12: Is AI sustainable? What ecological trade-offs are we willing to accept?",
        markdown: `> **Course Prompt (Reflect 12):** Is AI sustainable? What ecological trade-offs are we willing to accept?

## Weekly Reflection (Reflection 12)

Currently, I don't think AI is sustainable. It comes with significant environmental costs and requires large amounts of electricity and energy to train and operate models along with other natural resources to power data centers and keep them running. And since AI is becoming more popular, these demands increase and that puts more pressure on the environment.

AI has benefits since it is convenient, easy to use, and useful for education, research, and solving problems. This creates the trade-off. I think some environmental costs are reasonable when AI is being used for important purposes. However, using large amounts of electricity, energy, and water just to generate unnecessary content that a simpler search engine can help with is harder to justify. We need to prioritize the environment over constant technological progress. Make AI more sustainable and find a way to stop harming the environment, then we can accept its effects a bit more.`
      },
      markdown: `# Week 12, Make #11: AI & Ecology

**Track:** *Track A: Carbon Footprint Visualization*  
**Format:** Research Infographic & Comparative Environmental Dossier  
**Author:** Isabel Tse (DH 101)  
**Theme:** Carbon Footprint, Datacenter Power, GPT-3 Training Emissions, and Systemic Climate Accountability

---

## The Artifact

![Make 11: AI & Ecology - Carbon Footprint Infographic comparing GPT-3 training emissions (~522 tons CO2) to flights, household energy, urban trees, and national footprints](assets/images/week12-carbon-footprint.png)

### Key Infographic Comparisons: GPT-3 Training = ~522 Tons of CO2
How does the carbon emissions produced by a single GPT-3 training run compare to everyday metrics?

1. ✈️ **Flights:** For one single training run of GPT-3 (~522 tons CO2), the emissions equal approximately **560 passenger flights from New York City to London**.
2. 🏡 **Households:** The average U.S. household emits ~48 metric tons of CO2 per year. One GPT-3 training run produces the equivalent of **11.5 years of an average American household's total emissions**.
3. 🌳 **Trees:** The EPA estimates that an urban tree grown for 10 years absorbs ~0.060 metric tons of CO2. It would require **9,200 urban trees grown for a decade** to sequester the 522 tons of CO2 emitted from that single training run.
4. 🌍 **Countries:** Annually, AI systems have a projected carbon footprint of up to **102.6 million metric tons (Mt) of CO2**—roughly equivalent to the entire annual emissions of mid-sized nations such as **Colombia** or **Nigeria**.

---

## My Research

AI has environmental consequences that are often overlooked because people mainly experience it through screens and online applications. My research focuses on the carbon emissions and electricity required to train and operate AI models. My research also showed that estimating AI’s environmental impact is difficult because companies do not always disclose complete information about their energy consumption. Therefore, many of the numbers used to measure AI’s environmental footprint are estimates rather than exact measures.

---

## Research Documentation

For this project, I researched the environmental impact of artificial intelligence, focusing on the carbon emissions and electricity required to train AI models. I used several sources, including an article published this year, “How Much Electricity Does AI Consume?”, which explains that AI accounts for approximately 0.5% of global electricity consumption in 2025. I also used an article called “How Much Energy Does AI Use?” to understand the difference between energy needed to train AI models and energy required for individual requests. 

Another important source was the ML CO2 Calculator from GitHub, which demonstrates how carbon emissions depend on computer hardware, and the electricity source. To make the information easier to understand, I used the University of Michigan’s 2025 carbon footprint factsheet to see the estimates on what average households produce in terms of energy and I compared it to how much energy is used to train GPT-3 models. 

The hardest information to find was the exact carbon footprint per AI request. This is because estimates vary depending on the models and companies don’t always disclose their energy consumption. There are also several uncertainties because the exact environmental impact of AI is difficult to measure. Carbon emissions also vary depending on locations and energy sources, and technology companies make it difficult to calculate emissions accurately. Additionally, carbon emissions do not represent the entire environmental impact of AI. Lastly, AI technology is constantly changing and improving (meaning more energy usage). 

Overall, my research showed me that AI has environmental costs beyond what users see on their screens.

---

## Artist Statement

For my project, I focused on the carbon emissions produced by artificial intelligence. The environmental cost that concerns me the most is the amount of electricity required to operate AI systems and the increasing demand placed on data centers. I think this is important because AI is becoming a normal part of everyday life, but most people don’t consider the physical resources required to make it work. 

One of my main creative decisions was using comparisons to make large amounts of carbon emissions easier to understand. I compared the amount of carbon dioxide emissions it takes to train one GPT-3 model to household emissions, airplane flights, and even trees. I wanted viewers to understand the scale of the environmental impact rather than just look at the numbers and think “oh, that’s a lot”. 

I believe AI can become more sustainable, but that means companies need to develop more energy-efficient models, use renewable energy, and become more transparent about their environmental impact. Governments should also establish environmental standards that encourage companies to reduce emissions. This ties to personal responsibility as well. As an AI user myself, I need to be more conscious of when and why I use the technology. And I don’t think completely avoiding AI is necessary because it can be useful for education and creativity. However, people should understand that digital technology still has environmental consequences.

---

## Weekly Reflection (Reflection 12)

> **Course Prompt (Reflect 12):** Is AI sustainable? What ecological trade-offs are we willing to accept?

Currently, I don't think AI is sustainable. It comes with significant environmental costs and requires large amounts of electricity and energy to train and operate models along with other natural resources to power data centers and keep them running. And since AI is becoming more popular, these demands increase and that puts more pressure on the environment.

AI has benefits since it is convenient, easy to use, and useful for education, research, and solving problems. This creates the trade-off. I think some environmental costs are reasonable when AI is being used for important purposes. However, using large amounts of electricity, energy, and water just to generate unnecessary content that a simpler search engine can help with is harder to justify. We need to prioritize the environment over constant technological progress. Make AI more sustainable and find a way to stop harming the environment, then we can accept its effects a bit more.

---

## Reflection: Personal Use & Systemic Action

### Personal Reflection: Everyday AI Use

I find that I use AI to help simplify and explain assignments or terms to me. On average, I probably go into an AI search engine 5-6 times a week. The amount of energy I use is equivalent to the amount of electricity used if I run a microwave for ~20 seconds or keep a 10watt LED light bulb on for about 10 minutes. 

I am willing to start resorting to Google instead of an AI chatbot for things as simple as asking for definitions of words and phrases. This could save about half the energy I currently use. 

Something I cannot change is probably asking the chatbot to simplify assignments for me to understand. At this point, the chatbot knows how to explain things to me for my own personal understanding, and because it is a useful and helpful tool for me and this is something that the Google search engine cannot do, I won’t change this part of my AI usage.

---

## Systemic vs. Individual Action

Individuals can change the way they use AI and learn to use it in a way where it acts as a tool. Currently, people use it to do simple things and even input unnecessary prompts. Individuals should start using it for things that regular search engines/technology can’t do. 

Except, individuals cannot do it all themselves. I think that the main reason AI is overused is because people don’t know the impact it has. There needs to be a systemic change. This can include putting educating pop-ups on the AI pages themselves. This way, users can understand the effect that their usage has on the planet and technology. This change would make people more mindful about AI use since it forces people to have knowledge on the topic. AI companies are responsible for their product.

---

## Data Sources & Attributions
* Hannah Ritchie, *“AI & Electricity 2025”* ([Substack](https://hannahritchie.substack.com/p/ai-electricity-2025))
* Layer3Labs, *“How Much Energy Does AI Use?”* ([Guide](https://www.layer3labs.io/guides/how-much-energy-does-ai-use))
* ML CO2 Impact Calculator: Sasha Luccioni et al. ([GitHub](https://mlco2.github.io/impact/))
* Advanced Science News, *“Calculating the True Environmental Costs of AI”* ([Article](https://www.advancedsciencenews.com/calculating-the-true-environmental-costs-of-ai/))
* Nature, *“The Carbon Footprint of AI Computation”* ([Nature s41598-024-54271-x](https://www.nature.com/articles/s41598-024-54271-x))
* University of Michigan Center for Sustainable Systems, *“2025 Carbon Footprint Factsheet”* ([Factsheet CSS09-05](https://css.umich.edu/sites/default/files/2025-09/CSS09-05_0.pdf))
* U.S. Environmental Protection Agency (EPA), *“Greenhouse Gas Equivalencies Calculator Revision History”* ([EPA Calculator](https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-revision-history))`
    },
    {
      id: "week13",
      weekNumber: 13,
      file: "makes/week13.md",
      reflectionWeek: 13,
      title: "Futures of AI & Humanity",
      category: "Speculative Design",
      tags: ["Futures", "Speculation", "Humanities Manifesto"],
      summary: "Speculative humanities manifesto on preserving human meaning, public knowledge commons, and creative autonomy in the age of synthetic media.",
      reflection: {
        number: 13,
        title: "Futures of AI & Humanity",
        prompt: "Reflect 13: Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?",
        markdown: `> **Course Prompt (Reflect 13):** Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?

## Weekly Reflection (Reflection 13)

I imagined AI futures as somewhere in between utopian and dystopian because it has the potential to make everyday life easier, but can also create concerns if it is used in the wrong ways. It already creates concerns about job displacement, misinformation, privacy, and how much control we, as humans, give to technology. I don’t think it’ll create a completely terrible future though. Its impact depends on how we choose to develop, train, and use it. Humans’ excitement about AI reflects our desire for progress and convenience and new possibilities. At the same time, our fears reflect concerns about losing control, becoming too dependent on technology, and etc. The way we imagine the AI future obviously depends on how we use it in a responsible way. Therefore, I think that the future would be in between utopian and dystopian because it is dependent on how we regulate the dangers and benefits that come with technology.`
      },
      markdown: `# Week 13 – Futures of AI & Humanity

## The Artifact
A digital manifesto and speculative archive presenting three diverging futures for the digital humanities: the Fully Automated Academy, the Enclosed Corporate Oracle, and the Federated Open Commons.

## Process Notes
- Developed speculative scenarios grounded in current policy debates and open-source models.
- Designed an interactive switchable reading interface comparing the assumptions and consequences of each scenario.
- Authored a personal humanist pledge regarding creative practice.

## Reflection
The future of artificial intelligence is not predetermined by computational laws; it is shaped by social choices, institutional investments, and collective resistance. The digital humanities must actively participate in steering these technologies toward public good, artistic integrity, and collective liberation.

## Attribution & AI Use
- **Tools used**: Markdown, HTML
- **AI prompts**: "Provide counterarguments to the concept of AI as a public knowledge commons."
- **What AI generated**: Summary of corporate intellectual property arguments.
- **What you changed or decided**: Formulated rebuttals based on public interest and open scholarship principles.`
    }
  ],

  reflections: [
    {
      weekNumber: 1,
      title: "What counts as 'making' in the age of AI?",
      prompt: "Reflect 1: What counts as 'making' in the age of AI? What might be gained/lost when machines participate in making?",
      status: "Complete",
      date: "Week 01",
      markdown: `> **Course Prompt:** Reflect 1: What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?

# Week 1 Reflection: What Counts as Making in the Age of AI?

In the age of AI, making something doesn't necessarily mean creating every part of it yourself. It can mean having an original idea, making creative devisions, and guiding AI to generate content. There should be human interaction. When machines participate in making, we gain access to more creative possibilities, faster production, and the ability to experiment with ideas that might otherwise be difficult to achieve. On the negative end, we may lose personal effort and skill(s), and the experiences that traditionally make creative work meaningful and impressive. When AI does so much of the work, it can become harder to distinguish between human creativity and machine-generated content, making authorship and originality more complicated. There is also a risk that people may become more focused on producing results rather than appreciating the process of learning, experimenting, and developing their own abilities. Ultimately, AI expands how we create, but to be "making" in this age and consider it original, there needs to be some human interaction within the making. 

## Diving Deeper

- **Why does human involvement matter in creativity?** AI can generate products that meet specific criterias, but it does not understand the personal meaning or intention behind them. Human involvement gives a creation direction and purpose. 
- **How does AI change the meaning of being a creator?** it shifts creativity from physically producing to developing ideas, guiding processes, and making flexible decisions about the outcome, that don’t even truly represent what you truly want. 
- **What is lost when AI does most of the work?**   people may miss opportunities to develop their own skills through trial and error. The process of making something can be just as valuable as the final result.
- **What makes AI assisted work original?** originality depends partly on how much personal thought, intention, and decision making a person contributes, rather than just accepting whatever AI produces. `
    },
    {
      weekNumber: 2,
      title: "Patterns vs. The Human Condition",
      prompt: "Reflect 2: Can AI help us define what it means to be human, or does it reduce us to patterns?",
      status: "Complete",
      date: "Week 02",
      markdown: `> **Course Prompt:** Reflect 2: Can AI help us define what it means to be human, or does it reduce us to patterns?

# Week 2 Reflection: Patterns vs. The Human Condition

AI reduces us to patterns by showing and mirroring many aspects of human behavior and communication. Even though humans are more complicated than the data produced, AI is constantly analyzing and collecting data. It learns how certain demographics interact with it and would curate responses and products based on the recognized patterns humans unconsciously emit. AI takes the similarities between people and understands common human tendencies as well. We end up being reduced because patterns leave out the individuality and personal meaning humans have. Human identity is shaped by experiences, memories, emotions, and choices that cannot be represented as data. People also change, contradict themselves, and are unpredictable. AI focuses on what we repeatedly do, which turns us into a pattern to continue analyzing. Therefore, AI reduces us to patterns since it treats the data we produce as an adequate representation of who we are rather than the complexities of what it actually means to be human (the things we don't input to its systems). Tools such as GitHub or an AI assistance, for example, ChatGPT would respond back to you the same way you talk to it. If you talk professionally or in slang, it would respond to fit that vibe and curate personal needs off those specific words, phrases, etc that humans use. I've accepted the fact that AI has such a wide range of data on us.

## Diving Deeper

- **Why does AI rely on patterns to understand people?** AI identifies repeated behaviors, language, and preferences because that is what it can collect and analyze. This helps it predict what people might want or how people might respond.
- **How does this affect our understanding of human identity?** It can make people seem more predictable. Data captures what we express through technology but cannot fully represent our experiences, emotions, or reasons behind our decisions.
- **What happens when AI personalizes its responses?** It creates the impression that it understands us individually, when it may actually be recognizing common patterns in how we communicate.
- **What is missing from this process?** People are constantly changing and can act differently depending on their circumstances. This shows that human identity cannot be completely understood through data alone.`
    },
    {
      weekNumber: 3,
      title: "Authenticity & Co-Constructed Identity",
      prompt: "Reflect 3: What does 'authenticity' mean when identity is co-constructed with AI?",
      status: "Complete",
      date: "Week 03",
      markdown: `> **Course Prompt:** Reflect 3: What does “authenticity” mean when identity is co-constructed with AI?

# Week 3 Reflection: Authenticity & Co-Constructed Identity

“Authenticity” when identity is co-constructed with AI means that there is an active choice in being and expressing who you are. That there is originality. Especially in whatever is being input into the AI. Authenticity means that there is still recognition in whatever is original and expressed by a person. Identity is not always created by ourselves alone. Outside sources contribute to the making of each and every individual’s identity: family, culture, education, and technology influence how we think about ourselves. Co-constructing identity with AI is just an influence on ones-self and a change in relationships that help build an identity. We can still be authentic when being co-constructed with AI because there is still an aspect of using our own thinking and biases when interacting with AI. If an output still represents what a person believes and follows their choices, there is still an aspect of authenticity. Therefore, authenticity is less about creating with AI and more about maintaining autonomy (of thoughts and decisions). AI only acts as a tool for discovery.

## Diving Deeper

- **Why is AI better understood as a tool?** Stories often come from individual experiences, imagination, and perspectives. AI can help develop these ideas, but it cannot fully reproduce the personal meaning behind them.
- **How does AI influence the original vision?** It interprets prompts based on its training and may introduce details or ideas that the creator never intended. This can make the final story different from what the person originally imagined.
- **What is the difference between a tool and a collaborator?** A tool helps someone carry out an existing vision, while a collaborator contributes ideas that influence the direction of the work. AI can do both, depending on how it is used.
- **What did Make 3 reveal about creative control?** AI could visually develop and simplify the ideas provided, but its interpretations did not always match the intended vision. This showed that using AI still requires human judgment and revision.`
    },
    {
      weekNumber: 4,
      title: "AI in Storytelling & Comic Creation",
      prompt: "Reflect 4: Is AI a collaborator, tool, or plagiarist in storytelling?",
      status: "Complete",
      date: "Week 04",
      markdown: `> **Course Prompt:** Reflect 4: Is AI a collaborator, tool, or plagiarist in storytelling?

# Week 4 Reflection: Comic and Storytelling

In my opinion, AI is a tool in storytelling because it is a good resource for editing personal ideas. To me, storytelling comes from imagination and original ideas that you, as a person, have. AI is not able to exactly/fully replicate a human's personal vision for a story since it is made up by an individual (and each individual has a different way of thinking). AI is used as a tool to help further develop stories, but having it create the story may go against your own imagination. For AI to be a collaborator, it would have to help you come up with ideas and then build off combined prompts for an output. AI being a tool is similar to being a collaborator, but without the auto-generated ideas it produces for you. As I learned in Make 3, AI only knows what to output based on my description, yet it would also come up with its own depiction of certain panels. This made it clear to me that it is only used as a tool to visually create my ideas and even condense them down to something more concise. There will always be a collaboration aspect of AI because you are using it, but I still think that having it as a collaborator means having unintentional biases input into the work and your own personal ideas will not be fully reflected. If AI is used as a tool, it will be more specific to your own ideas and will leave more originality in the final output. 

## Diving Deeper

- **Why is AI better understood as a tool in personal storytelling?** Stories often come from individual experiences, imagination, and perspectives. AI can help develop these ideas, but it cannot fully reproduce the personal meaning behind them.
- **How does AI influence the original vision?** It interprets prompts based on its training and may introduce details or ideas that the creator never intended. This can make the final story different from what the person originally imagined.
- **What is the difference between a tool and a collaborator?** A tool helps someone carry out an existing vision, while a collaborator contributes ideas that influence the direction of the work. AI can do both, depending on how it is used.
- **What did Make 3 reveal about creative control?** AI could visually develop and simplify the ideas provided, but its interpretations did not always match the intended vision. This showed that using AI still requires human judgment and revision.`
    },
    {
      weekNumber: 5,
      title: "GIF & Remix Culture",
      prompt: "Reflect 5: How does AI alter authorship and remix culture? Who owns AI-made art?",
      status: "Complete",
      date: "Week 05",
      markdown: `> **Course Prompt:** Reflect 5: How does AI alter authorship and remix culture? Who owns AI-made art?

# Week 5 Reflection: GIF & Remix Culture

AI makes remixing so powerful and automated that we have to reconsider where we draw the boundary between using a tool creatively and having the tool create for us. With traditional art, when a person creates a work, the person is the author. With AI, it can become that a human idea becomes a generated output then edits, leading to the final work. AI dramatically expands the process of context and authorship because of the difference in scale and automation. Humans must make contributions to own art. This connects to what digital creativity is and the difference between using AI as a tool and delegating a creation to AI. Because AI performs transformations and creations itself, it forces us to reconsider how much human intentions necessary for something to count as genuinely authored. Therefore, ownership of AI-made art is dependent on whether AI was being used as a tool or not.

## Diving Deeper

- **Why is authorship more complicated with AI?** Traditional creative work usually has a clear creator, but AI introduces another source of contribution between the original idea and the final product.
- **How much human involvement is necessary to claim something as your own?** Having an idea alone may not represent much creative involvement if AI makes nearly all the decisions. The creator's choices, edits, and direction help establish their contribution.
- **What is the difference between using AI and delegating creativity to it?** Using AI means actively guiding and shaping the result, while delegating means allowing it to make most of the creative decisions independently.
- **What does this reveal about ownership?** Ownership should consider more than who generated the final image or text. It should also consider who contributed the original ideas, made meaningful decisions, and shaped the final result.`
    },
    {
      weekNumber: 6,
      title: "Reading Literature with Machines",
      prompt: "Reflect 6: What do we gain/lose when machines “read” literature for us?",
      status: "Complete",
      date: "Week 06",
      markdown: `> **Course Prompt:** Reflect 6: What do we gain/lose when machines “read” literature for us?

# Week 6 Reflection: Reading Literature with Machines

When we ask machines/different AI tools to “read” literature for us, we lose the aspect of human thinking and connection to the real world and real experiences. This assignment made me realize that we also lose emotion and imagination in analysis. Machines may reduce literature to numbers and patterns instead of meaning (as shown by Voyant). Other people created original works of literature, and using a machine may take away from the purpose of having humanly-created works of writing: to interpret and find the deeper meaning of the work based on one’s personal thoughts and experiences. Literature is subjective. A lot of times, its meaning comes from human interpretation based on cultural perspectives and social experiences that machines do not have. Not only do we think less critically, but machines may make literature become less emotional because they are not connecting it to their own feelings like humans tend to do. On the other hand, we gain deeper insight on certain aspects we might’ve missed. Machines can analyze literature quickly and efficiently, compare and contrast, provide different perspectives, and can assist us in understanding and finding patterns that humans may overlook. Machines are way more efficient than humans and could provide analysis with less bias as well.

## Diving Deeper

- **Why is human interpretation important in literature?** Literature often explores emotions, relationships, and experiences that readers understand differently depending on their own lives. Personal interpretation allows people to connect with meanings that cannot always be measured.
- **What can machines reveal that humans might overlook?** Tools like Voyant can identify patterns in language and word frequency that may be difficult to recognize through regular reading. This can introduce new ways of understanding a text.
- **Can efficiency replace emotional understanding?** AI can help organize and compare information, but recognizing a pattern is different from understanding why a particular passage matters to someone.
- **What is the most important balance?** AI should support literary analysis rather than replace personal interpretation. The strongest understanding comes from combining observable patterns with human thought and experience.`
    },
    {
      weekNumber: 7,
      title: "Global Geographies of AI Infrastructure",
      prompt: "Reflect 7: How does AI reshape global geographies of power, labor, and environment?",
      status: "Complete",
      date: "Week 07",
      markdown: `> **Course Prompt:** Reflect 7: How does AI reshape global geographies of power, labor, and environment?

# Week 7 Reflection: Global Geographies of AI Infrastructure

AI reshapes global geographies of power, labor, and environment because it has so much influence on where technology is developed, who controls it, where people work, and which communities and environments suffer and benefit from it. AI seems like something that exists only and mostly online, but underneath the surface, it is a tool that greatly depends on physical resources, human workers, and data centers all around the world. For example, a company headquartered in the U.S. might develop an AI system using tools and resources that would be manufactured in China. There is a global network in which different places contribute resources but do not necessarily receive equal economic benefit or decision-making power because the connection (corporate headquarters) between human interactions and the internal side of AI is located somewhere else. This also shows how wealthy countries have advantages. In terms of labor, AI is something that is growing so fast that it changes employment. It automates tasks, changes existing jobs, and leads to many inequalities in the job market. This connects to the cost of AI on the environment. Not only does AI require more human support behind the scenes in gathering materials and feeding it information, but it requires large amounts of electricity, water, and overall physical resources. Data centers use powerful computers and systems to train and operate the AI systems and keep them running. Growing demand for AI can increase pressure on local electricity grids and water supply (especially in areas that might already experience shortages). One more thing is that the environmental costs are very unevenly distributed. Communities near data centers and mining operations may experience more local environmental impacts while the benefits of AI are enjoyed by people farther away. 

## Diving Deeper

- **Why is AI more than just an online technology?** AI depends on physical infrastructure, including data centers, electricity, water, minerals, and human labor. This reveals that digital technology has real-world costs.
- **How does AI create unequal relationships between countries?** Different countries contribute resources, manufacturing, and labor, but the companies controlling AI receive most of the economic benefits. This creates an imbalance between those who support the technology and who profits from it.
- **Who benefits and who carries the costs?** Technology companies and users gain access to AI, while communities near mining operations and data centers may experience the environmental pressures.
- **Why does location matter in understanding AI?** Where resources are extracted, technology is manufactured, and data centers operate determines which communities experience the greatest effects.
- **What does this reveal about technological progress?** Progress in one part of the world can depend on resources and labor from another. Understanding AI requires looking beyond the companies developing it and examining the global systems supporting it.`
    },
    {
      weekNumber: 8,
      title: "Visibility and Invisibility in Networks",
      prompt: "Reflect 8: Who is visible/invisible in AI networks? How does visualization reveal or obscure power?",
      status: "Complete",
      date: "Week 08",
      markdown: `> **Course Prompt:** Reflect 8: Who is visible/invisible in AI networks? How does visualization reveal or obscure power?

# Week 8 Reflection: Networks of Knowledge & Power

AI networks involve many people and resources but they are not equally visible. On the surface, people usually see the large tech companies, engineers, and AI tools instead of the people and resources behind them. For example, AI depends on workers who review and feed data to train the algorithms. It also depends on artwork, writing, and other information that is curated by humans. In addition, AI required data centers, electricity, water, and other natural resources to operate. These parts are often more invisible. Visualization can help reveal these hidden connections by showing how data, workers, companies, and resources are connected. You get to see which companies and countries have the most power, the type of labor behind AI creation, etc. This helps us understand who contributes and benefits from AI. However, visualization can also hide important information/details depending on the focus. An example where visualization obscures power is that if there is more focus on the creation of batteries and chips like CPUs or GPUs, there is less focus on the companies and mining aspect; like how the lithium for batteries is extracted from the ground and what companies from what countries control it. In Chile, the mines are controlled by multiple joint countries and most economic revenue goes to them (companies like Mitsubishi). Another example would be in my own AI networking map. My focus was on the process from mine to the community. This blurs the line of economic aspects and affects that AI has. Therefore, it is important to look beyond what is immediately visible through visualization because it can help us understand AI networks on a deeper level since the way AI is presented can influence how people understand and judge the technology.

## Diving Deeper

- **Why are some contributors to AI more visible than others?** Large technology companies and engineers receive public attention because they are associated with innovation. Meanwhile, workers, mining operations, and resource suppliers receive less recognition.
- **How can visualization reveal hidden power structures?** Mapping connections between companies, workers, countries, and resources makes it easier to see who controls AI and who contributes to its development.
- **How can visualization also hide information?** A map only presents the information its creator chooses to include. Focusing on technology and infrastructure leaves out economic control, working conditions, and the communities affected.
- **What did my own AI network map reveal?** Focusing on the process from mining to communities helped show the physical connections behind AI, but it also limited how much attention was given to the other relationships between companies and countries.`
    },
    {
      weekNumber: 9,
      title: "Creativity in Endless Generation",
      prompt: "Reflect 9: What is creativity when AI can generate endlessly? Where is the human in generative work?",
      status: "Complete",
      date: "Week 09",
      markdown: `> **Course Prompt:** Reflect 9: What is creativity when AI can generate endlessly? Where is the human in generative work?

# Week 9 Reflection: Creativity in Endless Generation

Because AI can generate endlessly, creativity is more than just producing something new or visually appealing. It means having an original idea, experimenting with different possibilities, and making decisions about what you want to create. Even though AI can generate endless images, not every result represents what someone actually imagines. This shows how important human creativity and input is in terms of art. In generative work, humans come up with original ideas and pave the direction it should go. In my project, for example, I imagined a medieval kingdom in the clouds and decided what elements to include, what vibe there should be, etc. I also made decisions on changing the perspective, lighting, and overall atmosphere to get it as close to my imagination as possible. Like I introduced a balcony perspective because I wanted the world to feel smaller and the viewer feel more like they are in it. These decisions came from my own imagination, rather than AI dividing everything independently. My experience building this was interesting because I could see how the simplest instruction on a change could produce a completely different image. I started with a very basic idea and told it to change simple things, but the AI still went ahead and changed more. I had control over the direction of where the images would go, but not complete control over the final results. I could decide what I wanted to change, what I wanted to include, but AI sometimes interpreted my prompts differently than I intended and it would add details I didn’t ask for. And even if I were to be specific, the way that I interpret my description of my vision is very different from how the AI or someone else may view it. This made me struggle because I didn’t know how to make the AI produce what I wanted it to. 

## Diving Deeper

- **How did human decisions shape my medieval kingdom project?** I decided on the setting, atmosphere, perspective, and lighting. For example, choosing a balcony perspective helped create the feeling of looking into another world.
- **Why was it difficult to get the exact result I imagined?** AI interpreted descriptions differently than intended and sometimes changed details beyond the requested adjustments. This revealed the difference between imagining something and translating that imagination into instructions.
- **How much control does a person actually have?** The creator controls the direction through prompts and selections, but AI still influences the final appearance. Creativity becomes a process of negotiating between personal intention and machine interpretation.
- **What does this teach us about human creativity?** The human role involves recognizing what is missing, deciding what works, and developing a vision through experimentation.`
    },
    {
      weekNumber: 10,
      title: "Games, Rules, and Interactive Play",
      prompt: "Reflect 10: How does AI change our relationship to play, rules, and narrative?",
      status: "Complete",
      date: "Week 10",
      markdown: `> **Course Prompt:** Reflect 10: How does AI change our relationship to play, rules, and narrative?

# Week 10 Reflection: Games and Play

AI changes our relationship to play, rules, and narrative by making games more interactive and adaptable. In terms of playing games, traditionally, games follow rules created by developers, and players make choices within those boundaries. However, with how extensive AI can be and having it in hand, AI changes how these rules work by allowing games to respond to players actions, adjust difficulty, and create new challenges. AI can make games more personalized because it stores patterns and data to make future decisions. Players can interact with AI and will respond differently because there is a blurred line between what is and is not allowed in game rules. This makes games feel less predictable. This also changes the player's relationship with control because the game no longer has restrictive boundaries. Therefore, AI changes our relationship to games by not making players out to always follow a predetermined story and more like participants that shape the gaming experience. It also raises questions about who has control over a game: the developer, player, or is it fully AI, and what boundaries can AI produce? Play becomes less predictable because the interactions change completely when AI is implemented into gaming. Additionally, when AI is implemented, there begins a question of originality within creativity. It makes me wonder if the thing that is creating the game is truly AI because it is the one doing things its own way and interpretations while humans are the ones adjusting and working with it. Yes, we try to get results from AI that meet our expectations, but if we are the ones always changing our thoughts and phrasing, does that mean we are the ones creating it when we conform to AI interpretation? AI has infinite possibilities and can help with tuning one's imagination and making it reality, but can also limit our creativity because we have to work with what is given to us, not using our own creative interpretations. 

## Diving Deeper

- **Why does AI make games less predictable?** Traditional games generally follow established rules and storylines, while AI can respond to individual choices and create different interactions.
- **How does this change the player's role?** Players become more involved in shaping the experience instead of simply following a storyline designed in advance.
- **Who has control when AI participates in a game?** Developers establish the original boundaries, players make choices, and AI interprets those choices. This creates a shared form of control that becomes difficult to define.
- **Can AI expand creativity while also limiting it?** Yes, AI provides new possibilities, but players may have to adjust their ideas to fit what the system can understand and generate.
- **What happens when humans adapt to AI instead of the other way around?** This raises an important question about creative freedom. If people constantly change their ideas to satisfy the technology, the tool may begin shaping their imagination rather than simply supporting it.`
    },
    {
      weekNumber: 11,
      title: "The Invisible Labor of AI & Content Moderation",
      prompt: "Reflect 11: Who does the invisible work of AI, and who profits from it?",
      status: "Complete",
      date: "Week 11",
      markdown: `> **Course Prompt:** Reflect 11: Who does the invisible work of AI, and who profits from it?

# Week 11 Reflection: AI & Labor (Content Moderation)

Behind AI is thousands of human workers who help make those systems function. Content moderators and outsourced workers review harmful material, organize information, and help train and improve AI systems. Many of these workers are employed through third-party companies often in the Philippines and India. Although their work is essential, they frequently remain hidden from the people using these technologies. Meanwhile, large tech companies and social media platforms benefit financially from those people’s labor. They have guard-rails and improved products that are very visible from the surface. Outsourcing companies also earn money by providing these services and labor. This creates an imbalance. Workers perform the difficult and often overlooked labor, while larger companies receive the recognition and financial benefits. Ultimately, AI is not independent. It relies on human labor whose contributions are essential, yet undervalued.

## Diving Deeper

- **Why is AI not truly independent?** AI systems require people to organize information, review content, identify harmful material, and improve their performance. Their ability to function depends on human work that is often hidden
- **How does outsourcing affect the recognition workers receive?** Companies can benefit from workers in other countries without making their contributions visible to users. This creates a separation between the people doing the work and the companies receiving recognition
- **Why does this create an imbalance of power?** Workers perform essential tasks but may have less control over the technology and receive less recognition than the companies benefiting from their labor.
- **What should we reconsider?** When evaluating AI, we should consider not only what the technology can accomplish but also the people whose work makes those accomplishments possible.`
    },
    {
      weekNumber: 12,
      title: "AI & Ecological Sustainability",
      prompt: "Reflect 12: Is AI sustainable? What ecological trade-offs are we willing to accept?",
      status: "Complete",
      date: "Week 12",
      markdown: `> **Course Prompt:** Reflect 12: Is AI sustainable? What ecological trade-offs are we willing to accept?

# Week 12 Reflection: AI & Ecology (Carbon Footprint)

Currently, I don't think AI is sustainable. It comes with significant environmental costs and requires large amounts of electricity and energy to train and operate models along with other natural resources to power data centers and keep them running. And since AI is becoming more popular, these demands increase and that puts more pressure on the environment. AI has benefits since it is convenient, easy to use, and useful for education, research, and solving problems. This creates the trade-off. I think some environmental costs are reasonable when AI is being used for important purposes. However, using large amounts of electricity, energy, and water just to generate unnecessary content that a simpler search engine can help with is harder to justify. We need to prioritize the environment over constant technological progress. Make AI more sustainable and find a way to stop harming the environment, then we can accept its effects a bit more.

## Diving Deeper

- **Why is AI's environmental impact important?** AI requires electricity, water, and physical resources to operate. As demand increases, these requirements can place additional pressure on the environment.
- **Where should we draw the line?** Not every use of AI provides enough value to justify its environmental impact. We should consider whether a task actually requires AI or whether an alternative would work.
- **Can technological progress happen without environmental harm?** It requires companies to improve efficiency, reduce resource consumption, and consider the communities affected by their infrastructure
- **What does this reveal about responsibility?** Convenience should not automatically be treated as more important than environmental protection. Technological development needs to consider long-term consequences rather than focusing only on the result.`
    },
    {
      weekNumber: 13,
      title: "Futures of AI & Humanity",
      prompt: "Reflect 13: Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?",
      status: "Complete",
      date: "Week 13",
      markdown: `> **Course Prompt:** Reflect 13: Do we imagine AI futures as utopian, dystopian, or something in between? What do those visions reveal about us?

# Week 13 Reflection: Futures of AI & Humanity

I imagined AI futures as somewhere in between utopian and dystopian because it has the potential to make everyday life easier, but can also create concerns if it is used in the wrong ways. It already creates concerns about job displacement, misinformation, privacy, and how much control we, as humans, give to technology. I don’t think it’ll create a completely terrible future though. Its impact depends on how we choose to develop, train, and use it. Humans’ excitement about AI reflects our desire for progress and convenience and new possibilities. At the same time, our fears reflect concerns about losing control, becoming too dependent on technology, and etc. The way we imagine the AI future obviously depends on how we use it in a responsible way. Therefore, I think that the future would be in between utopian and dystopian because it is dependent on how we regulate the dangers and benefits that come with technology.

## Diving Deeper

- **Why is the future of AI difficult to predict?** AI has the potential to improve everyday life, but its effects depend on how people develop, regulate, and use it
- **How do our hopes and fears reflect society today?** Our excitement reflects a desire for convenience, progress, and new possibilities. Our concerns about privacy, misinformation, and job displacement reflect fears about losing control over technology.
- **Can AI create a better future without creating new problems?** Its benefits may come with trade-offs, meaning that improving one part of society could create challenges somewhere else. 
- **What is the biggest lesson about imagining AI futures?** The future is not something technology determines on its own. It reflects the decisions people make today, including what they prioritize, what risks they accept, and what they choose to protect.`
    }
  ],

  pages: [
    {
      slug: "about",
      title: "About Me",
      category: "Profile",
      desc: "Introduce yourself and your interests.",
      file: "pages/about.md"
    },
    {
      slug: "accessibility",
      title: "Accessibility",
      category: "Commitment",
      desc: "Explain how you considered accessibility in your work.",
      file: "pages/accessibility.md"
    },
    {
      slug: "how-i-use-ai",
      title: "How I Use AI",
      category: "Methodology",
      desc: "Describe how you approach AI use in this course.",
      file: "pages/how-i-use-ai.md"
    },
    {
      slug: "sustainability",
      title: "Sustainability & Ethics",
      category: "Ethics",
      desc: "Reflect on environmental and ecological implications of AI.",
      file: "pages/sustainability.md"
    },
    {
      slug: "markdown-guide",
      title: "Markdown Guide",
      category: "Reference",
      desc: "Quick reference for writing course pages and reflections.",
      file: "pages/markdown-guide.md"
    }
  ],

  aiLogs: [
    {
      id: "log-01",
      date: "2026-09-12",
      tool: "Claude 3.5 Sonnet",
      task: "Reverse Engineering conceptual taxonomy for Week 1 make",
      suggested: "Suggested analyzing interaction cascade models, dwell times, and metric-based engagement loops.",
      decision: "Accepted interaction vectors and UI affordances; rejected commercial marketing perspective in favor of cultural memory and epistemic flattening.",
      why: "Digital humanities requires focusing on how algorithms shape knowledge systems, not merely corporate platform monetization."
    },
    {
      id: "log-02",
      date: "2026-09-29",
      tool: "Gemini / Antigravity",
      task: "Minimalist portfolio architecture, neutral color system, and dark mode logic",
      suggested: "CSS custom properties for alabaster/obsidian palette, tab routing, and localStorage persistence.",
      decision: "Accepted architecture and palette; manually audited and improved WCAG 2.1 AA contrast ratios for secondary metadata text.",
      why: "Guarantees aesthetic elegance while preserving strict digital accessibility compliance."
    },
    {
      id: "log-03",
      date: "2026-10-02",
      tool: "ChatGPT & DALL•E",
      task: "Make 3: Comic narrative pacing and character illustration prompts ('Counting the Words')",
      suggested: "Dialogue options for a student caught in 'creative mode' streaming 4,872 words in one hour.",
      decision: "Accepted comedic arc; manually cleaned DALL•E visual artifacts and duplicate text using Canva layout tools.",
      why: "Generative tools lack human visual intentionality and require human curation for comic panel coherence."
    },
    {
      id: "log-04",
      date: "2026-10-06",
      tool: "GIPHY Creator",
      task: "Make 4: Swirl timing, caption placement, and continuous loop mechanics ('Outta there!')",
      suggested: "Automated swirl effect speed and 1-second continuous looping presets.",
      decision: "Adjusted rotational speed, customized border stylings, and calibrated timing to reflect frantic late-night study.",
      why: "Remix culture relies on human recontextualization to transform existing images into new cultural commentary."
    },
    {
      id: "log-05",
      date: "2026-10-12",
      tool: "ChatGPT & Voyant Tools",
      task: "Make 5: Distant vs. Close reading of Edgar Allan Poe's 'A Dream Within a Dream'",
      suggested: "Multi-page literary analysis of metaphors of sand and impermanence; follow-up condensed version.",
      decision: "Contrasted Voyant's statistical word counts (dream, weep, god) with ChatGPT's synthetic prose.",
      why: "Voyant revealed data without interpretive meaning; ChatGPT generated interpretation without source verification. Human analysis bridged the gap."
    },
    {
      id: "log-06",
      date: "2026-10-21",
      tool: "Perplexity & ChatGPT",
      task: "Make 6: Identifying coordinates of Virginia datacenters and Katanga DRC cobalt mines",
      suggested: "Citations to Virginia LIS legislative reports, Amnesty International cobalt investigations, and Azure data residency docs.",
      decision: "Cross-checked AI citations against official institutional databases before plotting layers on Google My Maps.",
      why: "Datacenter locations are intentionally obfuscated; AI search aided research, but human auditing was required for geospatial accuracy."
    },
    {
      id: "log-07",
      date: "2026-10-29",
      tool: "ChatGPT",
      task: "Make 9: Brainstorming branching narrative scenarios for Twine game 'the perfect lyrics'",
      suggested: "Branching options and dialogue trees for prompt engineering lyrics at 120bpm.",
      decision: "Authored all narrative decision points, variable logic, and aesthetic themes in Twine Harlowe.",
      why: "Interactive game agency requires human storytelling and player empathy that AI cannot construct autonomously."
    },
    {
      id: "log-08",
      date: "2026-11-05",
      tool: "Perplexity AI & Canva",
      task: "Make 10: Researching third-party contractor models and content moderation legal precedents",
      suggested: "Summaries of NYU Stern Center and Harvard JOLT findings on contractor isolation and NDAs.",
      decision: "Organized findings into a 5-part slide deck in Canva focusing on the human cost and corporate responsibility.",
      why: "Highlights the invisible labor that sustains artificial intelligence platforms."
    },
    {
      id: "log-09",
      date: "2026-11-14",
      tool: "ChatGPT, Perplexity & EPA Calculator",
      task: "Make 11: Converting 522 tons of CO2 (GPT-3 training) into tangible consumer equivalents",
      suggested: "Comparisons: ~560 NYC-London flights, 11.5 household years, 9,200 urban trees, 102.6Mt national AI footprint.",
      decision: "Audited calculations using University of Michigan Factsheet and EPA calculator; connected data to personal 5-6 queries/week usage.",
      why: "Grounds abstract computational numbers in concrete everyday realities to foster climate accountability."
    }
  ]
};
