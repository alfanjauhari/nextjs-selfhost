INSERT INTO
  posts (title, slug, content, created_at, updated_at)
VALUES
  (
    'First Post',
    'first-post',
    'This is the content of the first post.',
    NOW() + INTERVAL '1 second',
    NOW() + INTERVAL '1 second'
  ),
  (
    'Second Post',
    'second-post',
    'This is the content of the second post.',
    NOW() + INTERVAL '2 second',
    NOW() + INTERVAL '2 second'
  ),
  (
    'Third Post',
    'third-post',
    'This is the content of the third post.',
    NOW() + INTERVAL '3 second',
    NOW() + INTERVAL '3 second'
  ),
  (
    'Fourth Post',
    'fourth-post',
    'This is the content of the fourth post.',
    NOW() + INTERVAL '4 second',
    NOW() + INTERVAL '4 second'
  ),
  (
    'Fifth Post',
    'fifth-post',
    'This is the content of the fifth post.',
    NOW() + INTERVAL '5 second',
    NOW() + INTERVAL '5 second'
  ),
  (
    'Sixth Post',
    'sixth-post',
    'This is the content of the sixth post.',
    NOW() + INTERVAL '6 second',
    NOW() + INTERVAL '6 second'
  ),
  (
    'Seventh Post',
    'seventh-post',
    'This is the content of the seventh post.',
    NOW() + INTERVAL '7 second',
    NOW() + INTERVAL '7 second'
  ),
  (
    'Eighth Post',
    'eighth-post',
    'This is the content of the eighth post.',
    NOW() + INTERVAL '8 second',
    NOW() + INTERVAL '8 second'
  ),
  (
    'Ninth Post',
    'ninth-post',
    'This is the content of the ninth post.',
    NOW() + INTERVAL '9 second',
    NOW() + INTERVAL '9 second'
  ),
  (
    'Tenth Post',
    'tenth-post',
    'This is the content of the tenth post.',
    NOW() + INTERVAL '10 second',
    NOW() + INTERVAL '10 second'
  ) ON CONFLICT (slug)
DO NOTHING;