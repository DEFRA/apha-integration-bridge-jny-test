import holdings from './holdings.js'

const biosecurityMapPath =
  '/biosecurity-map/9a4739ec-7e85-420d-a626-e12b8dbb6029/968144fc-870b-49aa-9c21-582a419f067a'

export default {
  endpoint: 'case-management/case',
  validPayload: {
    applicationReferenceNumber: 'TB-1231-5678',
    journeyVersion: { major: 2, minor: 1 },
    journeyId:
      'GET_PERMISSION_TO_MOVE_ANIMALS_UNDER_DISEASE_CONTROLS_TB_ENGLAND',
    applicant: {
      type: 'guest',
      emailAddress: 'eoin.corr@defradev.onmicrosoft.com',
      name: {
        firstName: 'Eoin',
        lastName: 'Corr'
      }
    },
    sections: [
      { sectionKey: 'origin', title: 'Movement origin', questionAnswers: [] },
      {
        sectionKey: 'destination',
        title: 'Movement destination',
        questionAnswers: []
      },
      {
        sectionKey: 'licence',
        title: 'Receiving the licence',
        questionAnswers: []
      },
      {
        sectionKey: 'biosecurity-map',
        title: 'Biosecurity map',
        questionAnswers: [
          {
            question: 'Upload a biosecurity map',
            questionKey: 'upload-plan',
            answer: {
              type: 'file',
              value: {
                path: biosecurityMapPath,
                skipped: false
              },
              displayText: 'Map uploaded'
            }
          }
        ]
      }
    ],
    keyFacts: {
      country: {
        type: 'text',
        value: 'England'
      },
      licenceType: {
        type: 'text',
        value: 'TB15'
      },
      requester: {
        type: 'text',
        value: 'destination'
      },
      movementDirection: {
        type: 'text',
        value: 'on'
      },
      additionalInformation: {
        type: 'text',
        value: ''
      },
      numberOfCattle: {
        type: 'number',
        value: 12
      },
      originCph: {
        type: 'text',
        value: holdings.validCph
      },
      destinationCph: {
        type: 'text',
        value: holdings.validCph
      },
      originAddress: {
        type: 'address',
        value: {
          addressLine1: 'asdasdasd',
          addressTown: 'asdasdasd',
          addressPostcode: 'RG1 1vv'
        }
      },
      destinationAddress: {
        type: 'address',
        value: {
          addressLine1: 'asdasdasd',
          addressTown: 'asdasdasd',
          addressPostcode: 'RG1 1vv'
        }
      },
      originKeeperName: {
        type: 'name',
        value: { firstName: 'Test', lastName: 'test' }
      },
      destinationKeeperName: {
        type: 'name',
        value: { firstName: 'Test', lastName: 'Garcia' }
      },
      requesterCph: {
        type: 'text',
        value: holdings.validCph
      },
      biosecurityMaps: {
        type: 'file',
        value: [biosecurityMapPath]
      }
    }
  },
  missingApplicationReferenceMessage:
    'Required property "applicationReferenceNumber" is missing'
}
