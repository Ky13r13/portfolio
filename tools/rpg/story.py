import json
from http.client import HTTPSConnection, HTTPException


class StoryError(Exception):
    pass


def object_schema(**properties):
    return {
        'type': 'object',
        'properties': properties,
        'required': list(properties),
        'additionalProperties': False,
    }


TEXT = {'type': 'string'}
CHOICE = object_schema(label=TEXT, next_id={'type': 'integer'})
SCENE = object_schema(
    id={'type': 'integer'},
    description=TEXT,
    choices={'type': 'array', 'items': CHOICE},
)
SCHEMA = object_schema(title=TEXT, scenes={'type': 'array', 'items': SCENE})
PROMPT = '''Write a branching survival RPG about old friends in a dystopian future after their familiar world collapses.
Explore adrenaline, pushing past personal limits, and the human spirit. Keep the tone somber and the story non-graphic.
Create a full binary decision tree rooted at scene ID 1, with exactly 13 decision scenes and 14 endings.
Every decision scene has two meaningful action labels and two different next scene IDs. Every ending has zero choices.
Every scene except scene 1 has exactly one parent. Never loop, reuse a scene ID, or point to a missing scene.
Give the story a short title. Use 20–40 words per scene and keep each choice label short.'''


def validate_story(story):
    def invalid():
        return StoryError('The generated story had invalid branches. Generate a new story to try again.')

    if not isinstance(story, dict) or not isinstance(story.get('title'), str) or not story['title'].strip():
        raise invalid()
    scenes = story.get('scenes')
    if not isinstance(scenes, list) or len(scenes) != 27:
        raise invalid()

    by_id = {}
    for scene in scenes:
        if not isinstance(scene, dict) or type(scene.get('id')) is not int or scene['id'] in by_id:
            raise invalid()
        if not isinstance(scene.get('description'), str) or not scene['description'].strip():
            raise invalid()
        choices = scene.get('choices')
        if not isinstance(choices, list) or len(choices) not in (0, 2):
            raise invalid()
        for choice in choices:
            if not isinstance(choice, dict) or type(choice.get('next_id')) is not int:
                raise invalid()
            if not isinstance(choice.get('label'), str) or not choice['label'].strip():
                raise invalid()
        by_id[scene['id']] = scene

    pending = [1]
    visited = set()
    while pending:
        scene_id = pending.pop()
        if scene_id not in by_id or scene_id in visited:
            raise invalid()
        visited.add(scene_id)
        pending.extend(choice['next_id'] for choice in by_id[scene_id]['choices'])
    if len(visited) != len(scenes):
        raise invalid()
    return story


def generate_story(api_key):
    payload = {
        'model': 'gpt-4o-mini',
        'input': PROMPT,
        'max_output_tokens': 6200,
        'store': False,
        'text': {'format': {'type': 'json_schema', 'name': 'rpg_story', 'strict': True, 'schema': SCHEMA}},
    }
    connection = HTTPSConnection('api.openai.com', timeout=90)
    try:
        connection.request('POST', '/v1/responses', json.dumps(payload), {
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json',
        })
        response = connection.getresponse()
        if response.status in (401, 403):
            raise StoryError('OpenAI rejected the key or its permissions. Check the key and try again.')
        if response.status == 429:
            raise StoryError('OpenAI reported a rate or quota limit. Check your API project and try again.')
        if response.status != 200:
            raise StoryError(f'OpenAI could not generate the story (HTTP {response.status}).')
        raw = response.read(1_000_001)
    except (OSError, HTTPException) as error:
        raise StoryError('Could not reach OpenAI. Check your connection and try again.') from error
    finally:
        connection.close()

    try:
        if len(raw) > 1_000_000:
            raise ValueError('Response exceeds the configured limit')
        result = json.loads(raw)
        if result['status'] != 'completed':
            raise StoryError('OpenAI did not finish generating the story. Try again.')
        parts = [
            part for item in result['output'] if item['type'] == 'message'
            for part in item['content']
        ]
        if any(part['type'] == 'refusal' for part in parts):
            raise StoryError('OpenAI declined to generate this story. Try again.')
        text = ''.join(part['text'] for part in parts if part['type'] == 'output_text')
        return validate_story(json.loads(text))
    except (KeyError, TypeError, ValueError) as error:
        raise StoryError('OpenAI returned an unreadable story. Try again.') from error
