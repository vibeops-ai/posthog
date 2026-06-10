import { expectLogic } from 'kea-test-utils'

import { initKeaTests } from '~/test/init'

import { visualReviewPreferencesLogic } from './visualReviewPreferencesLogic'

describe('visualReviewPreferencesLogic', () => {
    let logic: ReturnType<typeof visualReviewPreferencesLogic.build>

    beforeEach(() => {
        initKeaTests()
        logic = visualReviewPreferencesLogic()
        logic.mount()
    })

    afterEach(() => {
        logic.unmount()
    })

    it('defaults commenting on the PR to off so it is opt-in', async () => {
        await expectLogic(logic).toMatchValues({ commentOnPrOnFinalize: false })
    })

    it.each([true, false])('remembers the commentOnPrOnFinalize choice (%s)', async (enabled) => {
        await expectLogic(logic, () => {
            logic.actions.setCommentOnPrOnFinalize(enabled)
        }).toMatchValues({ commentOnPrOnFinalize: enabled })
    })
})
