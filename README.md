# DERASH – Amharic Voice-Powered Emergency First-Aid Guide

**Making essential first-aid information more accessible to Amharic speakers through voice technology.**

## Overview

Derash is a web-based, Amharic voice-powered emergency first-aid guide designed to help people access understandable first-aid information during emergency situations.

Users can describe an emergency using their voice. Derash uses the Leyu speech recognition API to convert spoken Amharic into text, identifies a possible emergency category, and presents relevant, medically reviewed first-aid instructions after the user confirms the result.

Users can also select an emergency category manually.

## Problem Statement

During emergencies, people may need immediate access to basic first-aid information but struggle to find or understand reliable guidance. Language barriers, limited access to health information, and the stress of emergency situations can make it difficult to search through written instructions or navigate applications that are not designed for Amharic speakers.

Derash aims to reduce this accessibility barrier by allowing users to communicate an emergency in Amharic and receive clear, structured first-aid guidance in their language.

## Proposed Solution

Derash combines Amharic speech recognition with a simple, accessible web interface and a collection of medically reviewed first-aid instructions.

The application will:

1. Allow users to describe an emergency in Amharic using their voice.
2. Use the Leyu API to transcribe the spoken description into text.
3. Suggest a relevant emergency category.
4. Allow the user to confirm or correct the suggested category.
5. Display clear, step-by-step first-aid instructions.
6. Provide manual category selection as an alternative to voice input.

## Initial Emergency Categories

- Severe bleeding
- Burns
- Choking
- Seizures

## Technologies

- Frontend: React
- Styling: Tailwind CSS
- Backend: Python and FastAPI
- Speech Recognition: Leyu API
- Version Control: Git and GitHub

## Safety and Responsible Use

- First-aid instructions will be based on trusted medical guidance and reviewed before publication.
- Derash will not diagnose medical conditions or prescribe medication.
- Users will be encouraged to contact emergency services when necessary.
- Voice transcription and category suggestions will be presented for user confirmation.
- Audio recordings will not be unnecessarily retained.
- API credentials will be stored securely on the backend.

## Project Status

Currently in development as part of a hackathon project.

## Future Improvements

- Support for additional Amharic dialects.
- Afaan Oromo language support where suitable resources are available.
- Additional emergency categories.
- Improved accessibility and mobile support.
- Offline access to cached first-aid instructions.

## Acknowledgements

We acknowledge the Leyu project and its contributors for providing speech technology resources that support language-accessible applications.

## Team

Developed by a team of four students for the Leyu hackathon.

Team members and contributions will be listed here.

## License

This project's original source code is licensed under the Apache License 2.0.

Third-party datasets, APIs, models, and other resources retain their respective licences and terms of use.