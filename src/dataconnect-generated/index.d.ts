import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateUserData {
  user_insert: User_Key;
}

export interface Follow_Key {
  followerId: UUIDString;
  followedId: UUIDString;
  __typename?: 'Follow_Key';
}

export interface GetMoviesByGenreData {
  movies: ({
    id: UUIDString;
    title: string;
    year: number;
  } & Movie_Key)[];
}

export interface ListPublicMovieListsData {
  movieLists: ({
    id: UUIDString;
    name: string;
    description?: string | null;
  } & MovieList_Key)[];
}

export interface MovieListEntry_Key {
  movieListId: UUIDString;
  movieId: UUIDString;
  __typename?: 'MovieListEntry_Key';
}

export interface MovieList_Key {
  id: UUIDString;
  __typename?: 'MovieList_Key';
}

export interface Movie_Key {
  id: UUIDString;
  __typename?: 'Movie_Key';
}

export interface Review_Key {
  id: UUIDString;
  __typename?: 'Review_Key';
}

export interface UpdateMovieListData {
  movieList_update?: MovieList_Key | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface Watch_Key {
  id: UUIDString;
  __typename?: 'Watch_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface GetMoviesByGenreRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMoviesByGenreData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMoviesByGenreData, undefined>;
  operationName: string;
}
export const getMoviesByGenreRef: GetMoviesByGenreRef;

export function getMoviesByGenre(): QueryPromise<GetMoviesByGenreData, undefined>;
export function getMoviesByGenre(dc: DataConnect): QueryPromise<GetMoviesByGenreData, undefined>;

interface UpdateMovieListRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateMovieListData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateMovieListData, undefined>;
  operationName: string;
}
export const updateMovieListRef: UpdateMovieListRef;

export function updateMovieList(): MutationPromise<UpdateMovieListData, undefined>;
export function updateMovieList(dc: DataConnect): MutationPromise<UpdateMovieListData, undefined>;

interface ListPublicMovieListsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPublicMovieListsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListPublicMovieListsData, undefined>;
  operationName: string;
}
export const listPublicMovieListsRef: ListPublicMovieListsRef;

export function listPublicMovieLists(): QueryPromise<ListPublicMovieListsData, undefined>;
export function listPublicMovieLists(dc: DataConnect): QueryPromise<ListPublicMovieListsData, undefined>;

