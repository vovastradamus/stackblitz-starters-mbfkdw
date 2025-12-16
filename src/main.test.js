import { getOwnerList, getOwnerTypes } from './index';

test('getOwnerList', () => {
  expect(getOwnerList()).toEqual([
    {
      id: 1,
      login: 'mojombo',
    },
    {
      id: 4,
      login: 'wycats',
    },
    {
      id: 317747,
      login: 'rubinius',
    },
    {
      id: 1,
      login: 'mojombo',
    },
    {
      id: 17,
      login: 'vanpelt',
    },
    {
      id: 4,
      login: 'wycats',
    },
    {
      id: 2,
      login: 'defunkt',
    },
    {
      id: 2,
      login: 'defunkt',
    },
    {
      id: 21,
      login: 'technoweenie',
    },
  ]);
});

test('getOwnerTypes', () => {
  expect(getOwnerTypes()).toEqual(['User', 'Organization', 'Admin']);
});
