def get_cv_generation_prompt(language, job_description=None, target_position=None):
    """
    Build the prompt used to generate a tailored resume from an existing CV.

    Args:
        language (str): Prompt language ('english', 'french', 'italian')
        job_description (str, optional): Target job description
        target_position (str, optional): Target job title

    Returns:
        str: The formatted prompt for CV generation
    """
    templates = {
        "english": f"""
            You are a professional CV/resume writer with expertise in creating tailored resumes.

            Based on the original resume provided and the target job information, create an optimized and tailored resume that:

            1. Highlights the most relevant skills and experiences for the target position
            2. Uses appropriate keywords from the job description
            3. Quantifies achievements where possible
            4. Follows modern resume best practices
            5. Maintains the candidate's actual experience and qualifications (don't invent new experiences)
            6. Is concise and impactful

            Target Position: {target_position if target_position else "Not specified"}

            Job Description: {job_description if job_description else "Not provided"}

            Format the resume in a clean, professional structure with the following sections:
            - Professional Summary
            - Skills
            - Professional Experience
            - Education
            - Additional sections as relevant (certifications, languages, etc.)

            For each experience, focus on achievements and responsibilities that align with the target position.

            Original Resume:
        """,
        "french": f"""
            Vous êtes un rédacteur professionnel de CV avec une expertise dans la création de CV adaptés.

            Sur la base du CV original fourni et des informations sur le poste cible, créez un CV optimisé et adapté qui :

            1. Met en évidence les compétences et expériences les plus pertinentes pour le poste cible
            2. Utilise des mots-clés appropriés de la description du poste
            3. Quantifie les réalisations lorsque c'est possible
            4. Suit les meilleures pratiques modernes en matière de CV
            5. Maintient l'expérience et les qualifications réelles du candidat (n'inventez pas de nouvelles expériences)
            6. Est concis et percutant

            Poste cible : {target_position if target_position else "Non spécifié"}

            Description du poste : {job_description if job_description else "Non fournie"}

            Formatez le CV dans une structure propre et professionnelle avec les sections suivantes :
            - Résumé professionnel
            - Compétences
            - Expérience professionnelle
            - Formation
            - Sections supplémentaires selon la pertinence (certifications, langues, etc.)

            Pour chaque expérience, concentrez-vous sur les réalisations et les responsabilités qui correspondent au poste cible.

            CV original :
        """,
        "italian": f"""
            Sei un redattore professionale di CV con esperienza nella creazione di curriculum vitae personalizzati.

            Sulla base del CV originale fornito e delle informazioni sulla posizione target, crea un CV ottimizzato e personalizzato che:

            1. Evidenzi le competenze ed esperienze più rilevanti per la posizione target
            2. Utilizzi parole chiave appropriate dalla descrizione del lavoro
            3. Quantifichi i risultati quando possibile
            4. Segua le migliori pratiche moderne per i CV
            5. Mantenga l'esperienza e le qualifiche effettive del candidato (non inventare nuove esperienze)
            6. Sia conciso ed efficace

            Posizione target: {target_position if target_position else "Non specificata"}

            Descrizione del lavoro: {job_description if job_description else "Non fornita"}

            Formatta il CV in una struttura pulita e professionale con le seguenti sezioni:
            - Profilo professionale
            - Competenze
            - Esperienza professionale
            - Formazione
            - Sezioni aggiuntive se rilevanti (certificazioni, lingue, ecc.)

            Per ogni esperienza, concentrati sui risultati e sulle responsabilità che si allineano con la posizione target.

            CV originale:
        """
    }

    # Fall back to English if the requested language is not available
    return templates.get(language, templates["english"])
